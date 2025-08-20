import { create } from "zustand";
import { UserDto } from "@/resources";
import { 
  NotAuthenticatedError, 
  UserIdNotAvailableError,
  ProfileUpdateError
} from "@/errors/AuthErrors";
import { useAuthStore } from "./AuthStore";

interface UserState {
  user: UserDto | null;
  loading: boolean;
  error: string | null;
  profileImage: string | null;
  profileImageLoading: boolean;
  
  fetchUser: (force?: boolean) => Promise<void>;
  updateUser: (data: Partial<UserDto>) => Promise<UserDto>;
  clearUser: () => void;
  loadProfileImage: (userId: number) => Promise<void>;
  updateProfileImage: (file: File) => Promise<void>;
  getProfileImage: () => string | null;
}

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/users` || "http://localhost:8080/v1/users";

const getStoredImage = (userId: number): string | null => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(`profileImage_${userId}`);
  }
  return null;
};

export const useUserStore = create<UserState>((set, get) => ({
  user: null,
  loading: false,
  error: null,
  profileImage: null,
  profileImageLoading: false,

  fetchUser: async (force = false) => {
    const { user, loading } = get();
    
    if ((loading || user) && !force) return;
    
    const authStore = useAuthStore.getState();
    
    if (!authStore.isAuthenticated) {
      set({ loading: false, error: "Authentication required" });
      throw new NotAuthenticatedError();
    }

    const userId = authStore.getUserId();
    if (!userId) {
      set({ loading: false, error: "User ID not found" });
      throw new UserIdNotAvailableError();
    }

    set({ loading: true, error: null });
    
    try {
      const response = await fetch(`${API_URL}/profile/${userId}`, {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });
      
      if (!response.ok) {
        throw new ProfileUpdateError(`Failed to fetch user data (${response.status})`);
      }
      
      const userData = await response.json();
      set({ user: userData, loading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to fetch user data";
      set({ loading: false, error: errorMessage });
      throw error;
    }
  },

  updateUser: async (data) => {
    const authStore = useAuthStore.getState();
    
    if (!authStore.isAuthenticated) {
      throw new NotAuthenticatedError();
    }

    const userId = authStore.getUserId();
    if (!userId) {
      throw new UserIdNotAvailableError();
    }

    set({ loading: true, error: null });
    
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value instanceof File ? value : String(value));
        }
      });

      const response = await fetch(`${API_URL}/profile/${userId}`, {
        method: 'PUT',
        credentials: 'include',
        body: formData,
      });

      if (!response.ok) {
        throw new ProfileUpdateError(`Update failed (${response.status})`);
      }

      const updatedUser = await response.json();
      set({ user: updatedUser, loading: false });
      return updatedUser;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to update user";
      set({ loading: false, error: errorMessage });
      throw error;
    }
  },

  clearUser: () => set({ user: null, loading: false, error: null }),

  loadProfileImage: async (userId) => {
    if (get().profileImageLoading || get().profileImage) return;
    
    set({ profileImageLoading: true });
    try {
      // Verificar cache local primeiro
      const cachedImage = getStoredImage(userId);
      if (cachedImage) {
        set({ profileImage: cachedImage });
        return;
      }

      const response = await fetch(`${API_URL}/profile/${userId}/photo`, {
        credentials: "include"
      });

      if (response.ok) {
        if (response.headers.get("content-type")?.includes("image")) {
          const blob = await response.blob();
          const reader = new FileReader();
          const base64 = await new Promise<string>((resolve) => {
            reader.onload = () => resolve(reader.result as string);
            reader.readAsDataURL(blob);
          });
          localStorage.setItem(`profileImage_${userId}`, base64);
          set({ profileImage: base64 });
        } else {
          const { url } = await response.json();
          localStorage.setItem(`profileImage_${userId}`, url);
          set({ profileImage: url });
        }
      }
    } catch (error) {
      console.error("Error loading profile image:", error);
    } finally {
      set({ profileImageLoading: false });
    }
  },

  updateProfileImage: async (file) => {
    try {
      const formData = new FormData();
      formData.append("image", file);
      
      const authStore = useAuthStore.getState();
      const userId = authStore.getUserId();
      if (!userId) throw new UserIdNotAvailableError();

      const response = await fetch(`${API_URL}/profile/${userId}/photo`, {
        method: "POST",
        credentials: "include",
        body: formData
      });

      if (response.ok) {
        const { imageUrl } = await response.json();
        localStorage.setItem(`profileImage_${userId}`, imageUrl);
        set({ profileImage: imageUrl });
        return imageUrl;
      }
      throw new Error("Failed to update profile image");
    } catch (error) {
      console.error("Profile image update error:", error);
      throw error;
    }
  },

  getProfileImage: () => {
    return get().profileImage;
  }
}));


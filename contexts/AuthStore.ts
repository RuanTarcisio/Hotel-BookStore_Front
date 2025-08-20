import { create } from "zustand";
// import { toast } from "react-toastify";
// import { useUserStore } from "./UserStore";

interface User {
  id: number;
  email: string;
  name: string;
  roles?: string[];
}

interface AuthState {
  isAuthenticated: boolean;
  loading: boolean;
  user: User | null;

  checkSession: () => Promise<boolean>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (userData: FormData) => Promise<void>;
  redirectToSocialLogin: (provider: "google" | "github") => void;
  getUserId: () => number | null;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/v1";

export const useAuthStore = create<AuthState>((set, get) => ({
  isAuthenticated: false,
  loading: true,
  user: null,

  register: async (formData) => {
    try {
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to register user");
      }

      // Se registro foi bem-sucedido, verifica a sessão
      // await get().checkSession();
    } catch (error) {
      console.error("Registration error:", error);
      throw error;
    }
  },

  login: async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Login failed");
      }

      await get().checkSession();
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  },

  redirectToSocialLogin: (provider) => {
    if (typeof window !== "undefined") {
      window.location.href = `${API_URL}/oauth2/authorization/${provider}`;
    }
  },

  logout: async () => {
    try {
      await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
      await get().checkSession();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      const userId = get().user?.id;
      if (userId) {
        localStorage.removeItem(`profileImage_${userId}`);
      }
      set({
        isAuthenticated: false,
        user: null,
        loading: false,
      });
    }
  },


  checkSession: async () => {
    set({ loading: true });
    try {
      const res = await fetch(`${API_URL}/auth/check-session`, {
        credentials: "include",
      });

      if (res.ok) {
        const { id, email, name, roles } = await res.json();

        set({
          isAuthenticated: true,
          user: { id, email, name, roles },
          loading: false,
        });

        // Carrega a imagem de perfil via UserStore
        // const userStore = useUserStore.getState();
        // userStore.loadProfileImage(id);
        return true;
      }
      set({ isAuthenticated: false, user: null, loading: false });
      return false;
    } catch (error) {
      set({ isAuthenticated: false, user: null, loading: false });
      return false;
    }
  },


  getUserId: () => get().user?.id || null,
}));
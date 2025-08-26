// src/contexts/useAuthStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Role {
  authority: string;
}

interface User {
  id: number;
  email: string;
  name: string;
  roles?: Role[];
  profileImage: string;
}

interface AuthState {
  isAuthenticated: boolean;
  loading: boolean; // se estamos verificando sessão
  user: User | null;
  lastChecked: number; // timestamp da última verificação (sucesso ou falha)
  checkSession: (force?: boolean) => Promise<boolean>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (userData: FormData) => Promise<void>;
  redirectToSocialLogin: (provider: "google" | "github") => void;
  getUserId: () => number | null;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/v1";

// variável de closure para evitar chamadas concorrentes
let _pendingCheckSession: Promise<boolean> | null = null;

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      loading: false,
      user: null,
      lastChecked: 0,

      register: async (formData) => {
        try {
          const res = await fetch(`${API_URL}/auth/signup`, {
            method: "POST",
            credentials: "include",
            body: formData,
          });
          if (!res.ok) {
            const txt = await res.text();
            throw new Error(txt || "Falha ao registrar usuário");
          }
          await get().checkSession(true);
        } catch (err) {
          console.error("Registration error:", err);
          throw err;
        }
      },

      login: async (email, password) => {
        try {
          const res = await fetch(`${API_URL}/auth/signin`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ email, password }),
          });
          if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            throw new Error(data.message || "Falha no login");
          }
          await get().checkSession(true);
        } catch (err) {
          console.error("Login error:", err);
          throw err;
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
        } catch (err) {
          console.error("Logout error:", err);
        } finally {
          const userId = get().user?.id;
          if (userId) localStorage.removeItem(`profileImage_${userId}`);
          set({
            isAuthenticated: false,
            user: null,
            loading: false,
            lastChecked: Date.now(),
          });
        }
      },

      checkSession: async (force = false) => {
        const cacheTTL = 60_000; // 60s
        const now = Date.now();
        const last = get().lastChecked;
        const alreadyAuthenticated = get().isAuthenticated;

        // se já existe promise pendente, retorna ela
        if (_pendingCheckSession) return _pendingCheckSession;

        // se não for force e cache ainda válido, retorna true/false sem chamar API
        if (!force && now - last < cacheTTL) {
          return alreadyAuthenticated;
        }

        _pendingCheckSession = (async () => {
          set({ loading: true });
          try {
            const res = await fetch(`${API_URL}/users/check-session`, {
              credentials: "include",
            });

            if (res.ok) {
              const { id, email, name, roles, profileImage } = await res.json();
              set({
                isAuthenticated: true,
                user: { id, email, name, roles, profileImage },
                loading: false,
                lastChecked: Date.now(),
              });
              return true;
            } else {
              set({
                isAuthenticated: false,
                user: null,
                loading: false,
                lastChecked: Date.now(),
              });
              return false;
            }
          } catch (err) {
            console.error("Erro ao verificar sessão:", err);
            set({
              isAuthenticated: false,
              user: null,
              loading: false,
              lastChecked: Date.now(),
            });
            return false;
          } finally {
            _pendingCheckSession = null;
          }
        })();

        return _pendingCheckSession;
      },

      getUserId: () => get().user?.id || null,
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        lastChecked: state.lastChecked,
      }),
    }
  )
);

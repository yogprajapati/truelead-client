import { create } from "zustand";
import type { AuthStatus, AuthUser } from "@/app/types/auth";

// Access token lives in memory only (never persisted to localStorage or a
// non-HttpOnly cookie) — a deliberate XSS-resistant choice. A hard page
// refresh loses it on purpose; ProtectedRoute re-establishes the session
// via a silent /auth/refresh call using the HttpOnly refresh cookie.
interface AuthState {
  accessToken: string | null;
  user: AuthUser | null;
  status: AuthStatus;
  setSession: (accessToken: string, user: AuthUser) => void;
  setAccessToken: (accessToken: string) => void;
  setUser: (user: AuthUser) => void;
  clearSession: () => void;
  setStatus: (status: AuthStatus) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  user: null,
  status: "idle",
  setSession: (accessToken, user) => set({ accessToken, user, status: "authenticated" }),
  setAccessToken: (accessToken) => set({ accessToken }),
  setUser: (user) => set({ user, status: "authenticated" }),
  clearSession: () => set({ accessToken: null, user: null, status: "unauthenticated" }),
  setStatus: (status) => set({ status }),
}));

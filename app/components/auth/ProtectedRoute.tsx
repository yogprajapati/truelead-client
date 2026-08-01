"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { api, API_BASE_URL } from "@/app/lib/api";
import { useAuthStore } from "@/app/store/authStore";
import { useEventStream } from "@/app/hooks/useEventStream";
import type { AuthUser, RefreshResponse } from "@/app/types/auth";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

// Gates a page behind an authenticated session. A hard page refresh wipes
// the in-memory access token by design (see authStore.ts), so on mount we
// silently re-establish the session via the HttpOnly refresh cookie before
// rendering anything — this never flashes unauthenticated content, it just
// shows a spinner until the check resolves one way or the other.
export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const status = useAuthStore((s) => s.status);
  const router = useRouter();

  // Gated internally on status === "authenticated", so it's safe to call
  // unconditionally here rather than only once this component decides to
  // render children below.
  useEventStream();

  useEffect(() => {
    if (useAuthStore.getState().status === "authenticated") {
      return;
    }

    let cancelled = false;
    useAuthStore.getState().setStatus("authenticating");

    (async () => {
      try {
        const { accessToken } = (await axios
          .post(`${API_BASE_URL}/auth/refresh`, {}, { withCredentials: true })
          .then((r) => r.data.data)) as RefreshResponse;
        if (cancelled) return;
        useAuthStore.getState().setAccessToken(accessToken);

        const user = (await api.get("/auth/me")) as unknown as AuthUser;
        if (cancelled) return;
        useAuthStore.getState().setUser(user);
      } catch {
        if (!cancelled) {
          useAuthStore.getState().clearSession();
          router.replace("/auth");
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [router]);

  if (status !== "authenticated") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div
          role="status"
          aria-label="Loading"
          className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-primary"
        />
      </div>
    );
  }

  return <>{children}</>;
}

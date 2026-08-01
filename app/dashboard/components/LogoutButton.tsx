"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";
import { api } from "@/app/lib/api";
import { useAuthStore } from "@/app/store/authStore";

export default function LogoutButton() {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const clearSession = useAuthStore((s) => s.clearSession);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await api.post("/auth/logout");
    } catch {
      // Fail open: even if the network call errors, still clear local
      // state and redirect — never trap the user in the dashboard.
    } finally {
      clearSession();
      // A full browser navigation (window.location, not Next's client
      // router) rather than router.replace: this guarantees the
      // dashboard's history entry is truly replaced and no client-side
      // router cache/component state can linger, so pressing Back after
      // logout can never land back on the protected page.
      window.location.replace("/auth");
    }
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={isLoggingOut}
      className="flex w-full items-center gap-3 rounded-DEFAULT border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-60"
    >
      <LogOut className="h-4 w-4" strokeWidth={1.75} />
      {isLoggingOut ? "Signing out..." : "Log out"}
    </button>
  );
}

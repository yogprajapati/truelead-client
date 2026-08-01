"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useSearchParams, useRouter } from "next/navigation";
import AuthPanel, { type Mode } from "@/app/auth/components/AuthPanel";
import { useAuthStore } from "@/app/store/authStore";
import type { AuthSessionResponse } from "@/app/types/auth";

export default function AuthPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setSession = useAuthStore((s) => s.setSession);

  const initialMode: Mode = searchParams.get("mode") === "signup" ? "signup" : "signin";

  const handleAuthenticated = (session: AuthSessionResponse) => {
    setSession(session.accessToken, session.user);
    router.push("/dashboard");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-muted px-4 py-12">
      <div className="w-full max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-DEFAULT border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          Back to Home
        </Link>
      </div>
      <AuthPanel initialMode={initialMode} onAuthenticated={handleAuthenticated} />
    </main>
  );
}

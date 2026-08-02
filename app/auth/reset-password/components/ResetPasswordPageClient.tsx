"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useSearchParams } from "next/navigation";
import ResetPasswordForm from "@/app/auth/reset-password/components/ResetPasswordForm";
import Card from "@/app/components/ui/Card";

// Reads ?token= the same way AuthPageClient already reads ?mode= — a
// query-string param is the natural fit for a value that arrives via an
// emailed link, rather than a dynamic route segment.
export default function ResetPasswordPageClient() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-muted px-4 py-12">
      <div className="w-full max-w-sm">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-DEFAULT border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          Back to Home
        </Link>
      </div>
      <Card className="w-full max-w-sm overflow-hidden">
        {token ? (
          <ResetPasswordForm token={token} />
        ) : (
          <div className="flex w-full max-w-sm flex-col gap-4 px-6 py-8 text-center sm:px-8 sm:py-10">
            <h2 className="text-2xl font-bold text-foreground">Invalid reset link</h2>
            <p className="text-sm text-foreground/70">
              This password reset link is missing or malformed. Please request a new one.
            </p>
            <Link href="/auth/forgot-password" className="mt-2 text-sm font-semibold text-primary">
              Request a new link
            </Link>
          </div>
        )}
      </Card>
    </main>
  );
}

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import ForgotPasswordForm from "@/app/auth/forgot-password/components/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot Password | TrueLead",
  description: "Reset your TrueLead account password.",
};

export default function ForgotPasswordPage() {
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
      <div className="w-full max-w-sm overflow-hidden rounded-DEFAULT border border-border bg-background">
        <ForgotPasswordForm />
      </div>
    </main>
  );
}

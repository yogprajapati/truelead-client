import { Suspense } from "react";
import type { Metadata } from "next";
import ResetPasswordPageClient from "@/app/auth/reset-password/components/ResetPasswordPageClient";

export const metadata: Metadata = {
  title: "Reset Password | TrueLead",
  description: "Choose a new password for your TrueLead account.",
};

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordPageClient />
    </Suspense>
  );
}

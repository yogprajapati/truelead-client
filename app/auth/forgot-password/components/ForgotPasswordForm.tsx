"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/app/schemas/auth";
import { api } from "@/app/lib/api";

// A single-pane form, not AuthPanel's two-pane sliding sign-in/sign-up
// layout — that component's split design is architecturally binary
// (sign-in vs. sign-up) with no seam for a third mode. This matches how
// most sites handle password recovery: one focused card, not a split
// animated panel.
export default function ForgotPasswordForm() {
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordInput>({ resolver: zodResolver(forgotPasswordSchema) });

  const onSubmit = async (data: ForgotPasswordInput) => {
    setFormError(null);
    try {
      await api.post("/auth/forgot-password", data);
      // Always show the same confirmation regardless of whether the email
      // is registered — the backend's response is deliberately identical
      // either way, and the UI must not undermine that by branching here.
      setSubmitted(true);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  if (submitted) {
    return (
      <div className="flex w-full max-w-sm flex-col gap-4 px-8 py-10 text-center">
        <h2 className="text-2xl font-bold text-foreground">Check your email</h2>
        <p className="text-sm text-foreground/70">
          If an account exists for that email, we&apos;ve sent a link to reset your password.
        </p>
        <Link href="/auth" className="mt-2 text-sm font-semibold text-primary">
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full max-w-sm flex-col gap-5 px-8 py-10">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Forgot password?</h2>
        <p className="mt-1 text-sm text-foreground/70">
          Enter your email and we&apos;ll send you a link to reset your password.
        </p>
      </div>

      {formError && (
        <p
          role="alert"
          className="rounded-DEFAULT border border-primary/30 bg-primary/5 px-3 py-2 text-sm text-primary"
        >
          {formError}
        </p>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="forgot-email" className="text-sm font-medium text-foreground">
          Email
        </label>
        <input
          id="forgot-email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "forgot-email-error" : undefined}
          className="rounded-DEFAULT border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
          {...register("email")}
        />
        {errors.email && (
          <p id="forgot-email-error" className="text-sm text-primary">
            {errors.email.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 inline-flex items-center justify-center rounded-DEFAULT bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send reset link"}
      </button>

      <Link href="/auth" className="text-center text-sm font-semibold text-primary">
        Back to sign in
      </Link>
    </form>
  );
}

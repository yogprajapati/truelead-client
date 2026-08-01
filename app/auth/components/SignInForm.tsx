"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema, type SignInInput } from "@/app/schemas/auth";
import { api } from "@/app/lib/api";
import PasswordInput from "@/app/auth/components/PasswordInput";
import type { AuthSessionResponse } from "@/app/types/auth";

interface SignInFormProps {
  onSuccess: (session: AuthSessionResponse) => void;
}

export default function SignInForm({ onSuccess }: SignInFormProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInInput>({ resolver: zodResolver(signInSchema) });

  const onSubmit = async (data: SignInInput) => {
    setFormError(null);
    try {
      const session = (await api.post("/auth/login", data)) as unknown as AuthSessionResponse;
      onSuccess(session);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Unable to sign in right now.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full max-w-sm flex-col gap-5 px-8 py-10">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Sign in</h2>
        <p className="mt-1 text-sm text-foreground/70">Welcome back — enter your details.</p>
      </div>

      {formError && (
        <p role="alert" className="rounded-DEFAULT border border-primary/30 bg-primary/5 px-3 py-2 text-sm text-primary">
          {formError}
        </p>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="signin-email" className="text-sm font-medium text-foreground">
          Email
        </label>
        <input
          id="signin-email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "signin-email-error" : undefined}
          className="rounded-DEFAULT border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
          {...register("email")}
        />
        {errors.email && (
          <p id="signin-email-error" className="text-sm text-primary">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="signin-password" className="text-sm font-medium text-foreground">
          Password
        </label>
        <PasswordInput
          id="signin-password"
          registration={register("password")}
          autoComplete="current-password"
          ariaInvalid={!!errors.password}
          ariaDescribedBy={errors.password ? "signin-password-error" : undefined}
        />
        {errors.password && (
          <p id="signin-password-error" className="text-sm text-primary">
            {errors.password.message}
          </p>
        )}
        <Link href="/auth/forgot-password" className="self-end text-sm font-medium text-primary">
          Forgot password?
        </Link>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 inline-flex items-center justify-center rounded-DEFAULT bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {isSubmitting ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}

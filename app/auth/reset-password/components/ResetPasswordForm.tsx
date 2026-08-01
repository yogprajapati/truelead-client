"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema, type ResetPasswordInput } from "@/app/schemas/auth";
import { api } from "@/app/lib/api";
import PasswordInput from "@/app/auth/components/PasswordInput";

interface ResetPasswordFormProps {
  token: string;
}

export default function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordInput>({ resolver: zodResolver(resetPasswordSchema) });

  const onSubmit = async (data: ResetPasswordInput) => {
    setFormError(null);
    try {
      await api.post("/auth/reset-password", { token, new_password: data.password });
      setDone(true);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Unable to reset your password right now.");
    }
  };

  if (done) {
    return (
      <div className="flex w-full max-w-sm flex-col gap-4 px-8 py-10 text-center">
        <h2 className="text-2xl font-bold text-foreground">Password updated</h2>
        <p className="text-sm text-foreground/70">You can now sign in with your new password.</p>
        <button
          type="button"
          onClick={() => router.push("/auth")}
          className="mt-2 inline-flex items-center justify-center rounded-DEFAULT bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Go to sign in
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full max-w-sm flex-col gap-5 px-8 py-10">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Choose a new password</h2>
        <p className="mt-1 text-sm text-foreground/70">Enter and confirm your new password below.</p>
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
        <label htmlFor="reset-password" className="text-sm font-medium text-foreground">
          New password
        </label>
        <PasswordInput
          id="reset-password"
          registration={register("password")}
          autoComplete="new-password"
          ariaInvalid={!!errors.password}
          ariaDescribedBy={errors.password ? "reset-password-error" : undefined}
        />
        {errors.password && (
          <p id="reset-password-error" className="text-sm text-primary">
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="reset-confirm-password" className="text-sm font-medium text-foreground">
          Confirm new password
        </label>
        <PasswordInput
          id="reset-confirm-password"
          registration={register("confirmPassword")}
          autoComplete="new-password"
          blockPaste
          ariaInvalid={!!errors.confirmPassword}
          ariaDescribedBy={errors.confirmPassword ? "reset-confirm-password-error" : undefined}
        />
        {errors.confirmPassword && (
          <p id="reset-confirm-password-error" className="text-sm text-primary">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 inline-flex items-center justify-center rounded-DEFAULT bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {isSubmitting ? "Updating..." : "Update password"}
      </button>
    </form>
  );
}

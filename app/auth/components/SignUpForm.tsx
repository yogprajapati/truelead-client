"use client";

import { useEffect, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PASSWORD_REQUIREMENTS_HINT, resolveSignUpPayload, signUpSchema, type SignUpInput } from "@/app/schemas/auth";
import { OTHERS_VALUE, SECTOR_SUB_SECTORS, SECTORS } from "@/app/constants/auth/sectors";
import { api } from "@/app/lib/api";
import PasswordInput from "@/app/auth/components/PasswordInput";
import Button from "@/app/components/ui/Button";
import Select from "@/app/components/ui/Select";
import type { AuthSessionResponse } from "@/app/types/auth";

interface SignUpFormProps {
  onSuccess: (session: AuthSessionResponse) => void;
}

export default function SignUpForm({ onSuccess }: SignUpFormProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    control,
    resetField,
    formState: { errors, isSubmitting },
  } = useForm<SignUpInput>({ resolver: zodResolver(signUpSchema) });

  const sector = useWatch({ control, name: "sector" });
  const subSectorChoice = useWatch({ control, name: "subSectorChoice" });

  // Data-driven: every sector's option list already ends with OTHERS_VALUE
  // (see constants/sectors.ts) — no sector is special-cased by name here.
  const subSectorOptions = sector ? SECTOR_SUB_SECTORS[sector] : [];
  const isSectorOther = sector === OTHERS_VALUE;
  const isSubSectorOther = subSectorChoice === OTHERS_VALUE;

  // The available sub-sector options depend on the chosen sector, so a
  // stale choice from a previously selected sector must be cleared when
  // sector changes — otherwise an invalid combination could linger.
  useEffect(() => {
    resetField("subSectorChoice");
    resetField("subSectorOtherText");
  }, [sector, resetField]);

  const onSubmit = async (data: SignUpInput) => {
    setFormError(null);
    try {
      const payload = resolveSignUpPayload(data);
      const session = (await api.post("/auth/register", payload)) as unknown as AuthSessionResponse;
      onSuccess(session);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Unable to create your account right now.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full max-w-sm flex-col gap-4 px-6 py-8 sm:px-8 sm:py-10">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Create an account</h2>
        <p className="mt-1 text-sm text-foreground/70">Tell us a bit about your company.</p>
      </div>

      {formError && (
        <p role="alert" className="rounded-DEFAULT border border-primary/30 bg-primary/5 px-3 py-2 text-sm text-primary">
          {formError}
        </p>
      )}

      <Field id="signup-name" label="Name" error={errors.name?.message}>
        <input
          id="signup-name"
          type="text"
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "signup-name-error" : undefined}
          className="rounded-DEFAULT border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
          {...register("name")}
        />
      </Field>

      <Field id="signup-email" label="Email" error={errors.email?.message}>
        <input
          id="signup-email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "signup-email-error" : undefined}
          className="rounded-DEFAULT border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
          {...register("email")}
        />
      </Field>

      <Field id="signup-password" label="Password" error={errors.password?.message}>
        <PasswordInput
          id="signup-password"
          registration={register("password")}
          autoComplete="new-password"
          ariaInvalid={!!errors.password}
          ariaDescribedBy={errors.password ? "signup-password-error" : "signup-password-hint"}
          blockCopy
        />
        {!errors.password && (
          <p id="signup-password-hint" className="text-xs text-foreground/60">
            {PASSWORD_REQUIREMENTS_HINT}
          </p>
        )}
      </Field>

      <Field id="signup-confirm-password" label="Confirm Password" error={errors.confirmPassword?.message}>
        <PasswordInput
          id="signup-confirm-password"
          registration={register("confirmPassword")}
          autoComplete="new-password"
          ariaInvalid={!!errors.confirmPassword}
          ariaDescribedBy={errors.confirmPassword ? "signup-confirm-password-error" : undefined}
          blockCopy
          blockPaste
        />
      </Field>

      <Field id="signup-sector" label="Sector" error={errors.sector?.message}>
        <Controller
          control={control}
          name="sector"
          render={({ field }) => (
            <Select
              id="signup-sector"
              value={field.value ?? ""}
              onValueChange={field.onChange}
              options={SECTORS.map((s) => ({ value: s, label: s }))}
              placeholder="Select a sector"
              aria-invalid={!!errors.sector}
              aria-describedby={errors.sector ? "signup-sector-error" : undefined}
            />
          )}
        />
      </Field>

      {isSectorOther && (
        <Field id="signup-sector-other" label="Please specify your sector" error={errors.sectorOtherText?.message}>
          <input
            id="signup-sector-other"
            type="text"
            placeholder="e.g. Retail, Logistics..."
            aria-invalid={!!errors.sectorOtherText}
            aria-describedby={errors.sectorOtherText ? "signup-sector-other-error" : undefined}
            className="rounded-DEFAULT border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            {...register("sectorOtherText")}
          />
        </Field>
      )}

      <Field id="signup-sub-sector" label="Sub-Sector" error={errors.subSectorChoice?.message}>
        <Controller
          control={control}
          name="subSectorChoice"
          render={({ field }) => (
            <Select
              id="signup-sub-sector"
              value={field.value ?? ""}
              onValueChange={field.onChange}
              options={subSectorOptions.map((s) => ({ value: s, label: s }))}
              placeholder={sector ? "Select a sub-sector" : "Select a sector first"}
              disabled={!sector}
              aria-invalid={!!errors.subSectorChoice}
              aria-describedby={errors.subSectorChoice ? "signup-sub-sector-error" : undefined}
            />
          )}
        />
      </Field>

      {isSubSectorOther && (
        <Field
          id="signup-sub-sector-other"
          label="Please specify your sub-sector"
          error={errors.subSectorOtherText?.message}
        >
          <input
            id="signup-sub-sector-other"
            type="text"
            placeholder="e.g. Textiles, Retail Banking..."
            aria-invalid={!!errors.subSectorOtherText}
            aria-describedby={errors.subSectorOtherText ? "signup-sub-sector-other-error" : undefined}
            className="rounded-DEFAULT border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            {...register("subSectorOtherText")}
          />
        </Field>
      )}

      <Field id="signup-overview" label="Company Overview" error={errors.companyOverview?.message}>
        <textarea
          id="signup-overview"
          rows={3}
          aria-invalid={!!errors.companyOverview}
          aria-describedby={errors.companyOverview ? "signup-overview-error" : undefined}
          className="rounded-DEFAULT border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
          {...register("companyOverview")}
        />
      </Field>

      <Field id="signup-website" label="Website URL" error={errors.website?.message}>
        <input
          id="signup-website"
          type="url"
          placeholder="https://example.com"
          aria-invalid={!!errors.website}
          aria-describedby={errors.website ? "signup-website-error" : undefined}
          className="rounded-DEFAULT border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
          {...register("website")}
        />
      </Field>

      <Button type="submit" disabled={isSubmitting} className="mt-2 w-full">
        {isSubmitting ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-primary">
          {error}
        </p>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { OTHERS_VALUE, SECTOR_SUB_SECTORS, SECTORS } from "@/app/constants/auth/sectors";
import { api } from "@/app/lib/api";
import { useAuthStore } from "@/app/store/authStore";
import {
  resolveInitialSettingsValues,
  resolveSettingsPayload,
  settingsSchema,
  type SettingsInput,
} from "@/app/schemas/settings";
import type { AuthUser } from "@/app/types/auth";

// The Settings page: lets a company edit its own profile (Name, Sector,
// Sub-Sector, Company Overview, Website). Email is intentionally read-only
// here — changing it safely needs a re-verification flow, out of scope for
// this form. There's no password-change form here either, for the same
// "security-sensitive, deserves its own dedicated flow" reason.
export default function SettingsPage() {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const [formError, setFormError] = useState<string | null>(null);
  const [justSaved, setJustSaved] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    resetField,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<SettingsInput>({
    resolver: zodResolver(settingsSchema),
    // ProtectedRoute guarantees `user` is already loaded by the time this
    // page can render, so this is always the real profile, never a blank form.
    defaultValues: user ? resolveInitialSettingsValues(user) : undefined,
  });

  const sector = useWatch({ control, name: "sector" });
  const subSectorChoice = useWatch({ control, name: "subSectorChoice" });
  const subSectorOptions = sector ? SECTOR_SUB_SECTORS[sector] : [];
  const isSectorOther = sector === OTHERS_VALUE;
  const isSubSectorOther = subSectorChoice === OTHERS_VALUE;

  // Only clear the sub-sector when the user actively changes the sector
  // away from the value the form was initialized with — otherwise this
  // would wipe out the prefilled sub-sector on every mount.
  const [initializedSector] = useState(sector);
  useEffect(() => {
    if (sector !== initializedSector) {
      resetField("subSectorChoice");
      resetField("subSectorOtherText");
    }
  }, [sector, initializedSector, resetField]);

  const onSubmit = async (data: SettingsInput) => {
    setFormError(null);
    setJustSaved(false);
    try {
      const payload = resolveSettingsPayload(data);
      const updated = (await api.patch("/auth/profile", payload)) as unknown as AuthUser;
      setUser(updated);
      reset(resolveInitialSettingsValues(updated));
      setJustSaved(true);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Unable to save your profile right now.");
    }
  };

  if (!user) return null;

  return (
    <section aria-labelledby="settings-heading" className="max-w-2xl">
      <h1 id="settings-heading" className="text-2xl font-bold text-foreground">
        Settings
      </h1>
      <p className="mt-1 text-sm text-foreground/70">Manage your company profile.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-4">
        {formError && (
          <p role="alert" className="rounded-DEFAULT border border-primary/30 bg-primary/5 px-3 py-2 text-sm text-primary">
            {formError}
          </p>
        )}
        {justSaved && !isDirty && (
          <p role="status" className="rounded-DEFAULT border border-success/30 bg-success/10 px-3 py-2 text-sm text-success">
            Profile saved.
          </p>
        )}

        <Field id="settings-email" label="Email">
          <input
            id="settings-email"
            type="email"
            value={user.email}
            disabled
            className="cursor-not-allowed rounded-DEFAULT border border-border bg-muted px-3 py-2.5 text-sm text-foreground/50"
          />
        </Field>
        <p className="-mt-2 text-xs text-foreground/50">
          Email changes require re-verification and aren&apos;t available here yet.
        </p>

        <Field id="settings-name" label="Name" error={errors.name?.message}>
          <input
            id="settings-name"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.name}
            className="rounded-DEFAULT border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            {...register("name")}
          />
        </Field>

        <Field id="settings-sector" label="Sector" error={errors.sector?.message}>
          <select
            id="settings-sector"
            aria-invalid={!!errors.sector}
            className="rounded-DEFAULT border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            {...register("sector")}
          >
            {SECTORS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>

        {isSectorOther && (
          <Field id="settings-sector-other" label="Please specify your sector" error={errors.sectorOtherText?.message}>
            <input
              id="settings-sector-other"
              type="text"
              placeholder="e.g. Retail, Logistics..."
              aria-invalid={!!errors.sectorOtherText}
              className="rounded-DEFAULT border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
              {...register("sectorOtherText")}
            />
          </Field>
        )}

        <Field id="settings-sub-sector" label="Sub-Sector" error={errors.subSectorChoice?.message}>
          <select
            id="settings-sub-sector"
            aria-invalid={!!errors.subSectorChoice}
            className="rounded-DEFAULT border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            {...register("subSectorChoice")}
          >
            {subSectorOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>

        {isSubSectorOther && (
          <Field
            id="settings-sub-sector-other"
            label="Please specify your sub-sector"
            error={errors.subSectorOtherText?.message}
          >
            <input
              id="settings-sub-sector-other"
              type="text"
              placeholder="e.g. Textiles, Retail Banking..."
              aria-invalid={!!errors.subSectorOtherText}
              className="rounded-DEFAULT border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
              {...register("subSectorOtherText")}
            />
          </Field>
        )}

        <Field id="settings-overview" label="Company Overview" error={errors.companyOverview?.message}>
          <textarea
            id="settings-overview"
            rows={4}
            aria-invalid={!!errors.companyOverview}
            className="rounded-DEFAULT border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            {...register("companyOverview")}
          />
        </Field>

        <Field id="settings-website" label="Website URL" error={errors.website?.message}>
          <input
            id="settings-website"
            type="url"
            placeholder="https://example.com"
            aria-invalid={!!errors.website}
            className="rounded-DEFAULT border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            {...register("website")}
          />
        </Field>

        <button
          type="submit"
          disabled={isSubmitting || !isDirty}
          className="mt-2 inline-flex w-fit items-center justify-center rounded-DEFAULT bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : "Save changes"}
        </button>
      </form>
    </section>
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

import { z } from "zod";
import { OTHERS_VALUE, SECTORS, SECTOR_SUB_SECTORS, type Sector } from "@/app/constants/auth/sectors";
import type { AuthUser } from "@/app/types/auth";

// Mirrors signUpSchema (app/schemas/auth.ts) minus password/email — this
// form only edits the company-profile fields; email/password change
// through their own dedicated, re-verification-aware flows, not this one.
export const settingsSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    sector: z.enum(SECTORS, { message: "Select a sector" }),
    sectorOtherText: z.string().optional(),
    subSectorChoice: z.string().min(1, "Select a sub-sector"),
    subSectorOtherText: z.string().optional(),
    companyOverview: z.string().min(10, "Tell us a bit more about the company (at least 10 characters)"),
    website: z.string().min(1, "Website URL is required").url("Enter a valid URL, e.g. https://example.com"),
  })
  .superRefine((data, ctx) => {
    if (data.sector === OTHERS_VALUE && !data.sectorOtherText?.trim()) {
      ctx.addIssue({ code: "custom", path: ["sectorOtherText"], message: "Please specify your sector" });
    }
    if (data.subSectorChoice === OTHERS_VALUE && !data.subSectorOtherText?.trim()) {
      ctx.addIssue({ code: "custom", path: ["subSectorOtherText"], message: "Please specify your sub-sector" });
    }
  });

export type SettingsInput = z.infer<typeof settingsSchema>;

export interface SettingsPayload {
  name: string;
  sector: string;
  subSector: string;
  companyOverview: string;
  website: string;
}

// Resolves the sector/sub-sector fields actually sent to the API — same
// "Others" substitution rule as resolveSignUpPayload.
export function resolveSettingsPayload(data: SettingsInput): SettingsPayload {
  return {
    name: data.name,
    sector: data.sector === OTHERS_VALUE ? data.sectorOtherText!.trim() : data.sector,
    subSector: data.subSectorChoice === OTHERS_VALUE ? data.subSectorOtherText!.trim() : data.subSectorChoice,
    companyOverview: data.companyOverview,
    website: data.website,
  };
}

// The inverse of resolveSettingsPayload, for pre-filling the form from a
// stored user. A user registered with a free-text "Others" sector/sub-sector
// has a stored value that matches neither a fixed SECTORS option nor the
// literal word "Others" (see resolveSignUpPayload) — so it must be
// detected here and routed back into the "Others" text field, or the
// sector <select> would have no matching option to select at all.
export function resolveInitialSettingsValues(user: AuthUser): SettingsInput {
  const isKnownSector = (SECTORS as readonly string[]).includes(user.sector);
  const sector: Sector = isKnownSector ? (user.sector as Sector) : OTHERS_VALUE;
  const sectorOtherText = isKnownSector ? "" : user.sector;

  const knownSubSectors = SECTOR_SUB_SECTORS[sector];
  const isKnownSubSector = knownSubSectors.includes(user.sub_sector);
  const subSectorChoice = isKnownSubSector ? user.sub_sector : OTHERS_VALUE;
  const subSectorOtherText = isKnownSubSector ? "" : user.sub_sector;

  return {
    name: user.name,
    sector,
    sectorOtherText,
    subSectorChoice,
    subSectorOtherText,
    companyOverview: user.company_overview,
    website: user.website,
  };
}

import { z } from "zod";
import { OTHERS_VALUE, SECTORS } from "@/app/constants/auth/sectors";

export const signInSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export type SignInInput = z.infer<typeof signInSchema>;

const PASSWORD_RULES = {
  lowercase: /[a-z]/,
  uppercase: /[A-Z]/,
  digit: /[0-9]/,
  special: /[^A-Za-z0-9]/,
};

export const PASSWORD_REQUIREMENTS_HINT =
  "At least 8 characters, with an uppercase letter, a lowercase letter, a number, and a special character.";

// A single combined message listing exactly what's still missing, rather
// than one .regex() check per rule (which would only ever surface the
// first failing rule at a time). Exported so resetPasswordSchema below can
// reuse the exact same rule instead of duplicating it.
export const strongPasswordSchema = z.string().superRefine((value, ctx) => {
  const missing: string[] = [];
  if (value.length < 8) missing.push("at least 8 characters");
  if (!PASSWORD_RULES.lowercase.test(value)) missing.push("a lowercase letter");
  if (!PASSWORD_RULES.uppercase.test(value)) missing.push("an uppercase letter");
  if (!PASSWORD_RULES.digit.test(value)) missing.push("a number");
  if (!PASSWORD_RULES.special.test(value)) missing.push("a special character");

  if (missing.length > 0) {
    ctx.addIssue({ code: "custom", message: `Password must include ${missing.join(", ")}` });
  }
});

export const signUpSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.string().min(1, "Email is required").email("Enter a valid email address"),
    password: strongPasswordSchema,
    confirmPassword: z.string().min(1, "Please confirm your password"),
    sector: z.enum(SECTORS, { message: "Select a sector" }),
    // Only required when sector === OTHERS_VALUE — enforced below.
    sectorOtherText: z.string().optional(),
    // The sub-sector dropdown's selected value (always includes
    // OTHERS_VALUE as an option, see constants/sectors.ts).
    subSectorChoice: z.string().min(1, "Select a sub-sector"),
    // Only required when subSectorChoice === OTHERS_VALUE — enforced below.
    subSectorOtherText: z.string().optional(),
    companyOverview: z.string().min(10, "Tell us a bit more about the company (at least 10 characters)"),
    website: z.string().min(1, "Website URL is required").url("Enter a valid URL, e.g. https://example.com"),
  })
  .superRefine((data, ctx) => {
    if (data.confirmPassword !== data.password) {
      ctx.addIssue({ code: "custom", path: ["confirmPassword"], message: "Passwords do not match" });
    }
    if (data.sector === OTHERS_VALUE && !data.sectorOtherText?.trim()) {
      ctx.addIssue({ code: "custom", path: ["sectorOtherText"], message: "Please specify your sector" });
    }
    if (data.subSectorChoice === OTHERS_VALUE && !data.subSectorOtherText?.trim()) {
      ctx.addIssue({ code: "custom", path: ["subSectorOtherText"], message: "Please specify your sub-sector" });
    }
  });

export type SignUpInput = z.infer<typeof signUpSchema>;

export interface SignUpPayload {
  name: string;
  email: string;
  password: string;
  sector: string;
  subSector: string;
  companyOverview: string;
  website: string;
}

// Resolves the sector/sub-sector fields actually sent to the API: when
// "Others" was picked, the free-text value is what's submitted — the
// literal word "Others" is never sent as the sector or sub-sector itself.
export function resolveSignUpPayload(data: SignUpInput): SignUpPayload {
  return {
    name: data.name,
    email: data.email,
    password: data.password,
    sector: data.sector === OTHERS_VALUE ? data.sectorOtherText!.trim() : data.sector,
    subSector: data.subSectorChoice === OTHERS_VALUE ? data.subSectorOtherText!.trim() : data.subSectorChoice,
    companyOverview: data.companyOverview,
    website: data.website,
  };
}

export const forgotPasswordSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
  .object({
    password: strongPasswordSchema,
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .superRefine((data, ctx) => {
    if (data.confirmPassword !== data.password) {
      ctx.addIssue({ code: "custom", path: ["confirmPassword"], message: "Passwords do not match" });
    }
  });

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

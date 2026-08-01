import { BadgeCheck, UserCheck, Zap } from "lucide-react";
import type { TrustPoint } from "@/app/types/landing";

export const TRUST_CONTENT = {
  eyebrow: "Why TrueLead",
  headline: "Built on facts, not guesses",
};

export const TRUST_POINTS: TrustPoint[] = [
  {
    id: "verified",
    icon: BadgeCheck,
    title: "Every fact is real, verified, never invented",
    description:
      "We pull from real, live sources for every company profile. If we can't verify something, we don't make it up.",
  },
  {
    id: "control",
    icon: UserCheck,
    title: "You always have the final say",
    description:
      "Nothing gets sent on your behalf. Every report and every email is queued for your review — approve, edit, or reject before it ever reaches a prospect.",
  },
  {
    id: "speed",
    icon: Zap,
    title: "Built for speed, at scale",
    description:
      "Upload your entire list at once and get results back in minutes, not days — so your team spends time closing, not researching.",
  },
];

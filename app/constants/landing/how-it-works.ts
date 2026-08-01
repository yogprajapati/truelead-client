import type { HowItWorksStep } from "@/app/types/landing";

export const HOW_IT_WORKS_CONTENT = {
  eyebrow: "How it works",
  headline: "From spreadsheet to ready-to-send in four simple steps",
};

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    id: "upload",
    step: 1,
    title: "Upload your list",
    description:
      "Drop in a spreadsheet of your leads — company names, contacts, whatever you already have. Upload your whole list at once.",
  },
  {
    id: "research",
    step: 2,
    title: "We research every company",
    description:
      "We dig into each company's website and public presence so you already know who they are, what they do, and what's new with them.",
  },
  {
    id: "verify",
    step: 3,
    title: "We verify who's real",
    description:
      "Every company is checked against real financial and registration records, so you never waste time on a lead that isn't legitimate.",
  },
  {
    id: "review",
    step: 4,
    title: "You review and send",
    description:
      "You get a clear profile and a personalized outreach email already written for that company. Review it, tweak it if you like, and hit send — nothing goes out without your okay.",
  },
];

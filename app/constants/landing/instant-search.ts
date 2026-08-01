import { Search, Zap, ShieldCheck } from "lucide-react";
import type { InstantSearchHighlight } from "@/app/types/landing";

export const INSTANT_SEARCH_CONTENT = {
  eyebrow: "Instant Company Search",
  headline: "Or just search one company, instantly",
  subheadline:
    "Skip the spreadsheet when you only need one answer. Type a company name and get back a verified, structured profile — business model, products and services, contacts, and more.",
  ctaLabel: "Try Instant Search",
  ctaHref: "/auth?mode=signup",
};

export const INSTANT_SEARCH_HIGHLIGHTS: InstantSearchHighlight[] = [
  {
    id: "type-a-name",
    icon: Search,
    title: "Just type a name",
    description:
      "No upload, no wait for a batch to finish — search any company and get a structured profile back in seconds.",
  },
  {
    id: "instant-on-repeat",
    icon: Zap,
    title: "Instant on repeat searches",
    description:
      "Once a company's been looked up, every future search for it returns instantly — no repeat cost, no repeat wait.",
  },
  {
    id: "cross-verified",
    icon: ShieldCheck,
    title: "Cross-verified, not guessed",
    description:
      "Every profile passes through two AI passes that cross-check the facts against real search results before you see it.",
  },
];

// Illustrative only — the actual section always fetches real data through
// GET /api/v1/companies/lookup (see app/dashboard/search). This fixture
// exists purely to render the landing page mockup card.
export const INSTANT_SEARCH_MOCK = {
  companyName: "Acme Robotics",
  products: [
    { name: "Acme Arm", description: "6-axis robotic arm for warehouse pick-and-pack lines." },
    { name: "Acme Vision", description: "Camera-based defect detection for assembly lines." },
  ],
};

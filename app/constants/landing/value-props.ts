import { Search, ShieldCheck, FileText, Mail } from "lucide-react";
import type { ValueProp } from "@/app/types/landing";

export const VALUE_PROPS_CONTENT = {
  eyebrow: "What you get",
  headline: "Everything you need to reach out with confidence",
};

export const VALUE_PROPS: ValueProp[] = [
  {
    id: "research",
    icon: Search,
    title: "A full company snapshot",
    description:
      "What they do, who runs it, how big they are, and what's happening with them right now — all in one place, no digging required.",
  },
  {
    id: "verification",
    icon: ShieldCheck,
    title: "Legitimacy, verified",
    description:
      "Every company is checked against real financial and registration records before you spend a minute reaching out. No more chasing dead ends.",
  },
  {
    id: "report",
    icon: FileText,
    title: "One clear profile",
    description:
      "No more piecing together ten browser tabs. Every lead comes back as a single, easy-to-read prospect profile.",
  },
  {
    id: "outreach",
    icon: Mail,
    title: "Your first message, already written",
    description:
      "A personalized outreach email tailored to that specific company — just review it and send.",
  },
];

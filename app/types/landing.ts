import type { LucideIcon } from "lucide-react";

export interface NavLink {
  id: string;
  label: string;
  href: string;
}

export interface ValueProp {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface HowItWorksStep {
  id: string;
  step: number;
  title: string;
  description: string;
}

export interface TrustPoint {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface InstantSearchHighlight {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface FooterColumn {
  id: string;
  title: string;
  links: NavLink[];
}

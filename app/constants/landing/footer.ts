import type { FooterColumn } from "@/app/types/landing";

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    id: "product",
    title: "Product",
    links: [
      { id: "how-it-works", label: "How It Works", href: "#how-it-works" },
      { id: "why-us", label: "Why TrueLead", href: "#why-us" },
    ],
  },
  {
    id: "legal",
    title: "Legal",
    links: [
      { id: "privacy", label: "Privacy Policy", href: "#" },
      { id: "terms", label: "Terms of Service", href: "#" },
    ],
  },
];

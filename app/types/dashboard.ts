import type { LucideIcon } from "lucide-react";

export interface DashboardNavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  // Present only for items with a real, built page — absent items render
  // as inert placeholders (see Sidebar.tsx), same as before this field existed.
  href?: string;
}

export interface DashboardNavGroup {
  id: string;
  label: string;
  items: DashboardNavItem[];
}

import { LayoutDashboard, Users, FileText, Search, Settings } from "lucide-react";
import type { DashboardNavGroup } from "@/app/types/dashboard";

// Items without an `href` render as inert placeholders (see Sidebar.tsx).
export const DASHBOARD_NAV_GROUPS: DashboardNavGroup[] = [
  {
    id: "overview",
    label: "Overview",
    items: [{ id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" }],
  },
  {
    id: "workspace",
    label: "Workspace",
    items: [
      { id: "leads", label: "Leads", icon: Users, href: "/dashboard/leads" },
      { id: "reports", label: "Reports", icon: FileText, href: "/dashboard/reports" },
      { id: "search", label: "Search", icon: Search, href: "/dashboard/search" },
    ],
  },
  {
    id: "account",
    label: "Account",
    items: [{ id: "settings", label: "Settings", icon: Settings, href: "/dashboard/settings" }],
  },
];

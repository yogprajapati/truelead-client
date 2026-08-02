"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { DASHBOARD_NAV_GROUPS } from "@/app/constants/dashboard/dashboard-nav";
import LogoutButton from "@/app/dashboard/components/LogoutButton";
import BrandName from "@/app/components/BrandName";

interface SidebarNavProps {
  pathname: string;
  onNavigate?: () => void;
}

// The nav-group list itself, shared between the permanent desktop rail and
// the mobile drawer below — kept as one function so the two never drift
// out of sync with each other.
function SidebarNav({ pathname, onNavigate }: SidebarNavProps) {
  return (
    <div className="mt-8 flex flex-col gap-6">
      {DASHBOARD_NAV_GROUPS.map((group) => (
        <div key={group.id}>
          <p className="px-2 text-xs font-semibold uppercase tracking-wide text-foreground/50">{group.label}</p>
          <ul className="mt-2 flex flex-col gap-1">
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = item.href && pathname === item.href;

              if (!item.href) {
                return (
                  <li key={item.id}>
                    <span className="flex cursor-not-allowed items-center gap-3 rounded-DEFAULT px-2 py-2 text-sm text-foreground/70">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                      {item.label}
                    </span>
                  </li>
                );
              }

              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-DEFAULT px-2 py-2 text-sm transition-colors ${
                      isActive
                        ? "bg-primary/10 font-semibold text-primary"
                        : "text-foreground/70 hover:bg-background hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

// Below lg (1024px — the dashboard holds data-dense tables/forms, so it
// gets more room than the md-collapsing marketing nav), the permanent rail
// is replaced by a top bar + slide-in drawer, mirroring the same
// hamburger-toggle pattern already used by the public Header/MobileNav.
// State is self-contained here (not lifted to dashboard/layout.tsx), same
// as Header owns its own mobileOpen state.
export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobileNav = useCallback(() => setMobileOpen((prev) => !prev), []);
  const closeMobileNav = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      {/* Mobile/tablet top bar (<lg) */}
      <div className="flex items-center justify-between border-b border-border bg-muted px-4 py-3 lg:hidden">
        <p className="text-lg font-bold">
          <BrandName />
        </p>
        <button
          type="button"
          onClick={toggleMobileNav}
          aria-expanded={mobileOpen}
          aria-controls="dashboard-mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="text-foreground"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile/tablet drawer (<lg), only mounted while open */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/40" onClick={closeMobileNav} />
          <nav
            id="dashboard-mobile-nav"
            aria-label="Dashboard navigation"
            className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col justify-between overflow-y-auto border-r border-border bg-muted px-4 py-6"
          >
            <div>
              <p className="px-2 text-lg font-bold">
                <BrandName />
              </p>
              <SidebarNav pathname={pathname} onNavigate={closeMobileNav} />
            </div>
            <LogoutButton />
          </nav>
        </div>
      )}

      {/* Permanent rail (lg+) */}
      <nav
        aria-label="Dashboard navigation"
        className="hidden h-screen w-64 shrink-0 flex-col justify-between border-r border-border bg-muted px-4 py-6 lg:flex"
      >
        <div>
          <p className="px-2 text-lg font-bold">
            <BrandName />
          </p>
          <SidebarNav pathname={pathname} />
        </div>
        <LogoutButton />
      </nav>
    </>
  );
}

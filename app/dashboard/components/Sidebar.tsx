"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DASHBOARD_NAV_GROUPS } from "@/app/constants/dashboard/dashboard-nav";
import LogoutButton from "@/app/dashboard/components/LogoutButton";
import BrandName from "@/app/components/BrandName";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Dashboard navigation"
      className="flex h-screen w-64 shrink-0 flex-col justify-between border-r border-border bg-muted px-4 py-6"
    >
      <div>
        <p className="px-2 text-lg font-bold">
          <BrandName />
        </p>

        <div className="mt-8 flex flex-col gap-6">
          {DASHBOARD_NAV_GROUPS.map((group) => (
            <div key={group.id}>
              <p className="px-2 text-xs font-semibold uppercase tracking-wide text-foreground/50">
                {group.label}
              </p>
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
      </div>

      <LogoutButton />
    </nav>
  );
}

"use client";

import { useAuthStore } from "@/app/store/authStore";
import StatsRibbon from "@/app/dashboard/components/StatsRibbon";

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <section aria-labelledby="dashboard-heading">
      <h1 id="dashboard-heading" className="text-2xl font-bold text-foreground">
        Welcome back{user ? `, ${user.name}` : ""}
      </h1>
      <p className="mt-2 text-sm text-foreground/70">
        Here&apos;s a snapshot of your lead pipeline.
      </p>

      <div className="mt-6">
        <StatsRibbon />
      </div>
    </section>
  );
}

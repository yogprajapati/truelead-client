"use client";

import { useEffect, useState } from "react";
import { api } from "@/app/lib/api";
import type { LeadStats } from "@/app/types/leads";

interface StatCard {
  label: string;
  value: number;
}

function toCards(stats: LeadStats): StatCard[] {
  return [
    { label: "Total Leads Mapped", value: stats.total_leads },
    { label: "Approved", value: stats.approved },
    { label: "Pending Validation", value: stats.pending },
    { label: "Automated Blocks", value: stats.blocked },
  ];
}

// Dashboard workspace's statistics ribbon - fetched once on mount, not
// polled; Phase 2's SSE events keep the leads table below it fresh, and a
// full page/session refresh is enough to catch up these aggregate counts.
export default function StatsRibbon() {
  const [stats, setStats] = useState<LeadStats | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = (await api.get("/leads/stats")) as unknown as LeadStats;
        if (!cancelled) setStats(data);
      } catch {
        // Non-critical widget - a failed fetch just leaves the ribbon in
        // its loading state rather than surfacing an error banner.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!stats) {
    return (
      <div aria-label="Lead statistics" className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div
            key={i}
            className="h-18 animate-pulse rounded-DEFAULT border border-border bg-muted"
          />
        ))}
      </div>
    );
  }

  return (
    <div aria-label="Lead statistics" className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {toCards(stats).map((card) => (
        <div key={card.label} className="rounded-DEFAULT border border-border bg-muted px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-foreground/50">
            {card.label}
          </p>
          <p className="mt-1 text-2xl font-bold text-foreground">{card.value}</p>
        </div>
      ))}
    </div>
  );
}

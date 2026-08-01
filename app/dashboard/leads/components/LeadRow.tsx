"use client";

import ReviewStatusBadge from "@/app/components/ReviewStatusBadge";
import { useLeadsStore } from "@/app/store/leadsStore";
import type { LeadListItem } from "@/app/types/leads";

interface LeadRowProps {
  lead: LeadListItem;
}

// One lead's row. Subscribes only to its own entry in useLeadsStore (kept
// live by the SSE stream from Phase 2) with a fallback to the value the
// page fetched over HTTP — so a LEAD_COMPLETE event for this exact lead
// re-renders only this row, never the surrounding table or its siblings.
// Purely informational: viewing/approving/rejecting a report lives on the
// dedicated Reports page, not here.
export default function LeadRow({ lead }: LeadRowProps) {
  const liveStatus = useLeadsStore((s) => s.leadStatuses[lead.lead_id]);
  const status = liveStatus ?? lead.status;

  return (
    <tr className="border-b border-border last:border-0">
      <td className="px-4 py-3 text-sm font-medium text-foreground">{lead.company_name}</td>
      <td className="px-4 py-3 text-sm text-foreground/70">{lead.website || "—"}</td>
      <td className="px-4 py-3 text-sm capitalize text-foreground/70">{status}</td>
      <td className="px-4 py-3 text-sm">
        <ReviewStatusBadge reviewStatus={lead.review_status} />
      </td>
      <td className="px-4 py-3 text-sm text-foreground/50">
        {new Date(lead.created_at).toLocaleDateString()}
      </td>
    </tr>
  );
}

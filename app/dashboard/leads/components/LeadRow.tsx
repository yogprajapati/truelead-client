"use client";

import { useState } from "react";
import ReviewStatusBadge from "@/app/components/ReviewStatusBadge";
import { useLeadsStore } from "@/app/store/leadsStore";
import { MAX_MANUAL_LEAD_RETRIES, type LeadListItem } from "@/app/types/leads";

interface LeadRowProps {
  lead: LeadListItem;
  isPending: boolean;
  error?: string;
  onRetry: (leadId: string) => void;
  onDelete: (leadId: string) => void;
}

// One lead's row. Subscribes only to its own entry in useLeadsStore (kept
// live by the SSE stream from Phase 2) with a fallback to the value the
// page fetched over HTTP — so a LEAD_COMPLETE event for this exact lead
// re-renders only this row, never the surrounding table or its siblings.
// Viewing/approving/rejecting a report lives on the dedicated Reports
// page, not here — Retry/Delete are the only row-level actions this table
// owns.
export default function LeadRow({ lead, isPending, error, onRetry, onDelete }: LeadRowProps) {
  const liveStatus = useLeadsStore((s) => s.leadStatuses[lead.lead_id]);
  const status = liveStatus ?? lead.status;
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const canRetry = status === "failed" && (lead.manual_retry_count ?? 0) < MAX_MANUAL_LEAD_RETRIES;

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
      <td className="px-4 py-3 text-sm">
        {confirmingDelete ? (
          <div className="flex items-center gap-2">
            <span className="text-xs text-foreground/70">Delete this lead?</span>
            <button
              type="button"
              disabled={isPending}
              onClick={() => {
                setConfirmingDelete(false);
                onDelete(lead.lead_id);
              }}
              className="rounded-DEFAULT bg-primary px-2 py-1 text-xs font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? "Deleting..." : "Yes, delete"}
            </button>
            <button
              type="button"
              disabled={isPending}
              onClick={() => setConfirmingDelete(false)}
              className="rounded-DEFAULT border border-border px-2 py-1 text-xs text-foreground/70 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            {status === "failed" && (
              <button
                type="button"
                disabled={isPending || !canRetry}
                onClick={() => onRetry(lead.lead_id)}
                title={canRetry ? undefined : `Retry limit reached (max ${MAX_MANUAL_LEAD_RETRIES})`}
                className="rounded-DEFAULT border border-border px-2 py-1 text-xs font-medium text-foreground/70 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isPending ? "Retrying..." : "Retry"}
              </button>
            )}
            <button
              type="button"
              disabled={isPending}
              onClick={() => setConfirmingDelete(true)}
              className="rounded-DEFAULT border border-primary/30 px-2 py-1 text-xs font-medium text-primary disabled:cursor-not-allowed disabled:opacity-50"
            >
              Delete
            </button>
          </div>
        )}
        {error && <p className="mt-1 text-xs text-primary">{error}</p>}
      </td>
    </tr>
  );
}

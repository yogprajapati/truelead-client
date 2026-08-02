"use client";

import ReviewStatusBadge from "@/app/components/ReviewStatusBadge";
import Card from "@/app/components/ui/Card";
import { useLeadRowActions } from "@/app/dashboard/leads/hooks/useLeadRowActions";
import { MAX_MANUAL_LEAD_RETRIES, type LeadListItem } from "@/app/types/leads";

interface LeadCardProps {
  lead: LeadListItem;
  isPending: boolean;
  error?: string;
  onRetry: (leadId: string) => void;
  onDelete: (leadId: string) => void;
}

// The <md stacked-card equivalent of LeadRow's <table> row — same data,
// same retry/delete behavior (via the shared useLeadRowActions hook), just
// laid out for a narrow viewport instead of forcing horizontal table
// scroll to read every column.
export default function LeadCard({ lead, isPending, error, onRetry, onDelete }: LeadCardProps) {
  const { status, canRetry, confirmingDelete, requestDelete, cancelDelete, confirmDelete } = useLeadRowActions({
    lead,
    onDelete,
  });

  return (
    <Card className="flex flex-col gap-3 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-foreground">{lead.company_name}</p>
          <p className="truncate text-sm text-foreground/70">{lead.website || "—"}</p>
        </div>
        <ReviewStatusBadge reviewStatus={lead.review_status} />
      </div>

      <div className="flex items-center justify-between text-xs text-foreground/50">
        <span className="capitalize text-foreground/70">{status}</span>
        <span>{new Date(lead.created_at).toLocaleDateString()}</span>
      </div>

      {confirmingDelete ? (
        <div className="flex items-center gap-2 border-t border-border pt-3">
          <span className="flex-1 text-xs text-foreground/70">Delete this lead?</span>
          <button
            type="button"
            disabled={isPending}
            onClick={confirmDelete}
            className="rounded-DEFAULT bg-primary px-2 py-1 text-xs font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Deleting..." : "Yes, delete"}
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={cancelDelete}
            className="rounded-DEFAULT border border-border px-2 py-1 text-xs text-foreground/70 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2 border-t border-border pt-3">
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
            onClick={requestDelete}
            className="rounded-DEFAULT border border-primary/30 px-2 py-1 text-xs font-medium text-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            Delete
          </button>
        </div>
      )}
      {error && <p className="text-xs text-primary">{error}</p>}
    </Card>
  );
}

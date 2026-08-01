"use client";

import ReviewStatusBadge from "@/app/components/ReviewStatusBadge";
import type { LeadListItem } from "@/app/types/leads";

interface ReportsListProps {
  leads: LeadListItem[];
  isLoading: boolean;
  selectedLeadId: string | null;
  onSelect: (leadId: string, companyName: string) => void;
}

// A plain, clean list of companies with a generated report — deliberately
// not a data-grid table. Selecting one shows its Report + Email directly
// in the panel beside this list (see ReportDetailPanel), never behind a
// separate "View Report" click into a modal.
export default function ReportsList({ leads, isLoading, selectedLeadId, onSelect }: ReportsListProps) {
  if (isLoading) {
    return <p className="px-1 py-8 text-center text-sm text-foreground/50">Loading reports...</p>;
  }

  if (leads.length === 0) {
    return (
      <p className="px-1 py-8 text-center text-sm text-foreground/50">
        No generated reports yet. Reports appear here once a lead finishes enrichment.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {leads.map((lead) => {
        const isSelected = lead.lead_id === selectedLeadId;
        return (
          <li key={lead.lead_id}>
            <button
              type="button"
              onClick={() => onSelect(lead.lead_id, lead.company_name)}
              aria-current={isSelected ? "true" : undefined}
              className={`flex w-full flex-col gap-1.5 rounded-DEFAULT border px-4 py-3 text-left transition-colors ${
                isSelected
                  ? "border-primary/40 bg-primary/5"
                  : "border-border bg-background hover:bg-muted"
              }`}
            >
              <span className="text-sm font-medium text-foreground">{lead.company_name}</span>
              <span className="flex items-center justify-between gap-2">
                <ReviewStatusBadge reviewStatus={lead.review_status} />
                <span className="text-xs text-foreground/50">
                  {new Date(lead.created_at).toLocaleDateString()}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

import LeadRow from "@/app/dashboard/leads/components/LeadRow";
import LeadCard from "@/app/dashboard/leads/components/LeadCard";
import type { LeadListItem } from "@/app/types/leads";

interface LeadTableProps {
  leads: LeadListItem[];
  isLoading: boolean;
  pendingLeadId: string | null;
  rowErrors: Record<string, string>;
  onRetry: (leadId: string) => void;
  onDelete: (leadId: string) => void;
}

const COLUMNS = ["Company", "Website", "Status", "Review Status", "Uploaded", "Actions"];

// Below md, a 6-column table would either force horizontal scrolling to
// read every field or compress illegibly — so this renders as a stacked
// LeadCard list instead (same data, same retry/delete behavior, both
// sharing useLeadRowActions) below md, and as the original table at md+.
export default function LeadTable({
  leads,
  isLoading,
  pendingLeadId,
  rowErrors,
  onRetry,
  onDelete,
}: LeadTableProps) {
  if (isLoading) {
    return <p className="rounded-DEFAULT border border-border px-4 py-8 text-center text-sm text-foreground/50">Loading leads...</p>;
  }

  if (leads.length === 0) {
    return (
      <p className="rounded-DEFAULT border border-border px-4 py-8 text-center text-sm text-foreground/50">
        No leads match the current filters.
      </p>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-3 md:hidden">
        {leads.map((lead) => (
          <LeadCard
            key={lead.lead_id}
            lead={lead}
            isPending={pendingLeadId === lead.lead_id}
            error={rowErrors[lead.lead_id]}
            onRetry={onRetry}
            onDelete={onDelete}
          />
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-DEFAULT border border-border md:block">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-border bg-muted">
              {COLUMNS.map((col) => (
                <th key={col} className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-foreground/50">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <LeadRow
                key={lead.lead_id}
                lead={lead}
                isPending={pendingLeadId === lead.lead_id}
                error={rowErrors[lead.lead_id]}
                onRetry={onRetry}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

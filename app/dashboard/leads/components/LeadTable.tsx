import LeadRow from "@/app/dashboard/leads/components/LeadRow";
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

export default function LeadTable({
  leads,
  isLoading,
  pendingLeadId,
  rowErrors,
  onRetry,
  onDelete,
}: LeadTableProps) {
  return (
    <div className="overflow-x-auto rounded-DEFAULT border border-border">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b border-border bg-muted">
            {COLUMNS.map((col) => (
              <th
                key={col}
                className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-foreground/50"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={COLUMNS.length} className="px-4 py-8 text-center text-sm text-foreground/50">
                Loading leads...
              </td>
            </tr>
          ) : leads.length === 0 ? (
            <tr>
              <td colSpan={COLUMNS.length} className="px-4 py-8 text-center text-sm text-foreground/50">
                No leads match the current filters.
              </td>
            </tr>
          ) : (
            leads.map((lead) => (
              <LeadRow
                key={lead.lead_id}
                lead={lead}
                isPending={pendingLeadId === lead.lead_id}
                error={rowErrors[lead.lead_id]}
                onRetry={onRetry}
                onDelete={onDelete}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

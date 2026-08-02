"use client";

import Select from "@/app/components/ui/Select";
import type { SortDir, SortField, StatusFilter } from "@/app/types/leads";

interface LeadFilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
  sortBy: SortField;
  sortDir: SortDir;
  onSortChange: (sortBy: SortField, sortDir: SortDir) => void;
}

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

const SORT_OPTIONS: { value: `${SortField}:${SortDir}`; label: string }[] = [
  { value: "created_at:desc", label: "Newest first" },
  { value: "created_at:asc", label: "Oldest first" },
  { value: "company_name:asc", label: "Company A–Z" },
  { value: "company_name:desc", label: "Company Z–A" },
  { value: "status:asc", label: "Status" },
];

// The list view's "structured status select filter" + "multi-column
// sorted states" — a centralized control bar sitting above LeadTable,
// isolated so its own input churn (typing a search query) doesn't force
// the whole page component to re-render, only this bar and whatever
// consumes its committed values.
export default function LeadFilterBar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  sortBy,
  sortDir,
  onSortChange,
}: LeadFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <input
        type="search"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search by company name..."
        aria-label="Search leads by company name"
        className="w-full rounded-DEFAULT border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none sm:max-w-xs"
      />

      <div className="flex flex-col gap-3 sm:flex-row">
        <Select
          value={status}
          onValueChange={(v) => onStatusChange(v as StatusFilter)}
          options={STATUS_OPTIONS}
          aria-label="Filter by review status"
          className="min-w-0"
        />

        <Select
          value={`${sortBy}:${sortDir}`}
          onValueChange={(v) => {
            const [field, dir] = v.split(":") as [SortField, SortDir];
            onSortChange(field, dir);
          }}
          options={SORT_OPTIONS}
          aria-label="Sort leads"
          className="min-w-0"
        />
      </div>
    </div>
  );
}

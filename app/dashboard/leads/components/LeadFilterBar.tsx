"use client";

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

      <div className="flex gap-3">
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value as StatusFilter)}
          aria-label="Filter by review status"
          className="rounded-DEFAULT border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <select
          value={`${sortBy}:${sortDir}`}
          onChange={(e) => {
            const [field, dir] = e.target.value.split(":") as [SortField, SortDir];
            onSortChange(field, dir);
          }}
          aria-label="Sort leads"
          className="rounded-DEFAULT border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

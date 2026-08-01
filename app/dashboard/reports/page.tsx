"use client";

import { useEffect, useState } from "react";
import { api } from "@/app/lib/api";
import LeadFilterBar from "@/app/dashboard/leads/components/LeadFilterBar";
import Pagination from "@/app/dashboard/leads/components/Pagination";
import ReportDetailPanel from "@/app/dashboard/reports/components/ReportDetailPanel";
import ReportsList from "@/app/dashboard/reports/components/ReportsList";
import type { LeadListResponse, SortDir, SortField, StatusFilter } from "@/app/types/leads";

const PAGE_SIZE = 20;
const SEARCH_DEBOUNCE_MS = 400;

// The dedicated Reports section: only leads whose enrichment actually
// produced a report (hasReport=true, filtered server-side — see
// services.ListLeadsForUser's HasReportOnly). Master-detail layout — a
// plain company list on the left, the selected company's Report + Email
// directly beside it on the right — never a data-grid table with a
// separate "View Report" click-through into a modal.
export default function ReportsPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [sortBy, setSortBy] = useState<SortField>("created_at");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);

  const [data, setData] = useState<LeadListResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  const [selectedLead, setSelectedLead] = useState<{ id: string; companyName: string } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setIsLoading(true);
      try {
        const result = (await api.get("/leads", {
          params: {
            hasReport: "true",
            search: debouncedSearch || undefined,
            status: status === "all" ? undefined : status,
            sortBy,
            sortDir,
            page,
            pageSize: PAGE_SIZE,
          },
        })) as unknown as LeadListResponse;
        if (!cancelled) setData(result);
      } catch {
        if (!cancelled) setData({ leads: [], total_count: 0, page: 1, page_size: PAGE_SIZE });
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [debouncedSearch, status, sortBy, sortDir, page, refreshKey]);

  return (
    // h-full fills main's viewport-bounded height (see dashboard/layout.tsx)
    // rather than growing with content — combined with min-h-0 on the row
    // below and overflow-y-auto only on the detail column, this keeps the
    // heading/filter bar/company list fixed in place while a long report
    // scrolls within its own column only.
    <section aria-labelledby="reports-heading" className="flex h-full flex-col gap-6">
      <div>
        <h1 id="reports-heading" className="text-2xl font-bold text-foreground">
          Reports
        </h1>
        <p className="mt-1 text-sm text-foreground/70">
          Select a company to review its generated report and approve or reject its outreach email.
        </p>
      </div>

      <LeadFilterBar
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
          setSelectedLead(null);
        }}
        status={status}
        onStatusChange={(value) => {
          setStatus(value);
          setPage(1);
          setSelectedLead(null);
        }}
        sortBy={sortBy}
        sortDir={sortDir}
        onSortChange={(field, dir) => {
          setSortBy(field);
          setSortDir(dir);
          setPage(1);
          setSelectedLead(null);
        }}
      />

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
        <div className="flex flex-col gap-4">
          <ReportsList
            leads={data?.leads ?? []}
            isLoading={isLoading}
            selectedLeadId={selectedLead?.id ?? null}
            onSelect={(id, companyName) => setSelectedLead({ id, companyName })}
          />

          {data && data.total_count > 0 && (
            <Pagination
              page={data.page}
              pageSize={data.page_size}
              totalCount={data.total_count}
              onPageChange={(newPage) => {
                setPage(newPage);
                setSelectedLead(null);
              }}
            />
          )}
        </div>

        <div className="h-full min-h-64 overflow-y-auto">
          {selectedLead ? (
            <ReportDetailPanel
              leadId={selectedLead.id}
              companyName={selectedLead.companyName}
              onReviewed={() => {
                setSelectedLead(null);
                setRefreshKey((k) => k + 1);
              }}
            />
          ) : (
            <div className="flex h-full items-center justify-center rounded-DEFAULT border border-dashed border-border text-sm text-foreground/50">
              Select a company from the list to view its report.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

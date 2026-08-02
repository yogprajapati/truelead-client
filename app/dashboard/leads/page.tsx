"use client";

import { useEffect, useState } from "react";
import { api } from "@/app/lib/api";
import LeadFilterBar from "@/app/dashboard/leads/components/LeadFilterBar";
import LeadTable from "@/app/dashboard/leads/components/LeadTable";
import Pagination from "@/app/dashboard/leads/components/Pagination";
import UploadBatchButton from "@/app/dashboard/leads/components/UploadBatchButton";
import UploadPreviewDialog from "@/app/dashboard/leads/components/UploadPreviewDialog";
import { useBatchUpload } from "@/app/dashboard/leads/hooks/useBatchUpload";
import { useLeadActions } from "@/app/dashboard/leads/hooks/useLeadActions";
import type { LeadListResponse, SortDir, SortField, StatusFilter } from "@/app/types/leads";

const PAGE_SIZE = 20;
const SEARCH_DEBOUNCE_MS = 400;

// The "Comprehensive Lead Filtering Engine": full-text search, a review
// status filter, and sorted pagination, all served by one backend
// aggregation per request (GET /api/v1/leads) rather than a client-side
// filter over an unbounded fetched list. Purely informational — viewing a
// report and approving/rejecting it lives on the dedicated Reports page.
export default function LeadsPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [sortBy, setSortBy] = useState<SortField>("created_at");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);

  const [data, setData] = useState<LeadListResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  // Bumped whenever a batch finishes uploading, to trigger a refetch of
  // the current page.
  const [refreshKey, setRefreshKey] = useState(0);

  const upload = useBatchUpload({
    onUploaded: () => {
      // A newly uploaded batch's leads sort to the top under the default
      // "Newest first" order — jump back to page 1 so they're actually
      // visible instead of silently landing off the currently-viewed page.
      setPage(1);
      setRefreshKey((k) => k + 1);
    },
  });

  // A retried lead's status changes in place (still on this page); a
  // deleted lead disappears from this page's count. Both cases are
  // covered by a plain refetch of the current page, same as upload's
  // refreshKey bump — simplest option that stays correct, at the cost of
  // page.tsx not currently handling "this delete emptied the last item on
  // the current page" (falls back to whatever Pagination already does for
  // an out-of-range page).
  const leadActions = useLeadActions({
    onChanged: () => setRefreshKey((k) => k + 1),
  });

  // Debounce the search box so every keystroke doesn't fire a request.
  // Resetting to page 1 happens in the event handlers below instead of a
  // derived effect, per this project's "no setState directly in an
  // effect body" rule - it's a direct response to a user action, not a
  // synchronization concern.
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
    <section aria-labelledby="leads-heading" className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 id="leads-heading" className="text-2xl font-bold text-foreground">
            Leads
          </h1>
          <p className="mt-1 text-sm text-foreground/70">
            Search, filter, and track leads across every uploaded batch.
          </p>
        </div>
        <UploadBatchButton onFileSelected={upload.handleFileSelected} disabled={upload.isSubmitting} />
      </div>

      {upload.error && (
        <p role="alert" className="rounded-DEFAULT border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
          {upload.error}
        </p>
      )}

      {upload.pendingFile && upload.preview && (
        <UploadPreviewDialog
          fileName={upload.pendingFile.name}
          preview={upload.preview}
          isSubmitting={upload.isSubmitting}
          onConfirm={upload.confirmUpload}
          onCancel={upload.cancelPreview}
        />
      )}

      <LeadFilterBar
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        status={status}
        onStatusChange={(value) => {
          setStatus(value);
          setPage(1);
        }}
        sortBy={sortBy}
        sortDir={sortDir}
        onSortChange={(field, dir) => {
          setSortBy(field);
          setSortDir(dir);
          setPage(1);
        }}
      />

      <LeadTable
        leads={data?.leads ?? []}
        isLoading={isLoading}
        pendingLeadId={leadActions.pendingLeadId}
        rowErrors={leadActions.errors}
        onRetry={leadActions.retryLead}
        onDelete={leadActions.deleteLead}
      />

      {data && data.total_count > 0 && (
        <Pagination
          page={data.page}
          pageSize={data.page_size}
          totalCount={data.total_count}
          onPageChange={setPage}
        />
      )}
    </section>
  );
}

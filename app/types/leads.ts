// Mirrors backend services.LeadListItem / LeadStats / LeadListResult
// (backend/services/mongo_repo_leads.go) — the JSON shape returned by
// GET /api/v1/leads and GET /api/v1/leads/stats.

export const REVIEW_STATUS_APPROVED = "approved";
export const REVIEW_STATUS_REJECTED = "rejected";
export const REVIEW_STATUS_PENDING = "pending_review";

export type StatusFilter = "all" | typeof REVIEW_STATUS_APPROVED | typeof REVIEW_STATUS_REJECTED;

// MAX_MANUAL_LEAD_RETRIES mirrors backend models.MaxManualLeadRetries — a
// duplicated constant, not fetched from the API, since it changes about as
// often as the API contract itself does.
export const MAX_MANUAL_LEAD_RETRIES = 3;

export interface LeadListItem {
  lead_id: string;
  batch_id: string;
  company_name: string;
  website?: string;
  status: string;
  created_at: string;
  review_status?: string;
  stage?: string;
  run_status?: string;
  manual_retry_count?: number;
}

export interface LeadListResponse {
  leads: LeadListItem[];
  total_count: number;
  page: number;
  page_size: number;
}

export interface LeadStats {
  total_leads: number;
  approved: number;
  pending: number;
  blocked: number;
}

export type SortField = "company_name" | "created_at" | "status";
export type SortDir = "asc" | "desc";

export interface LeadListParams {
  search: string;
  status: StatusFilter;
  sortBy: SortField;
  sortDir: SortDir;
  page: number;
  pageSize: number;
}

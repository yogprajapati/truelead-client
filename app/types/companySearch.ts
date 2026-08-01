// Mirrors backend models.FirmographicLookupDoc / models.RecentSearch
// (backend/models/company_lookup.go, backend/models/recent_search.go) — the
// JSON shape returned by GET /api/v1/companies/lookup and
// GET /api/v1/companies/recent-searches.

export const BUSINESS_MODEL_PRODUCT = "product";
export const BUSINESS_MODEL_SERVICE = "service";
export const BUSINESS_MODEL_HYBRID = "hybrid";

export type BusinessModel =
  | typeof BUSINESS_MODEL_PRODUCT
  | typeof BUSINESS_MODEL_SERVICE
  | typeof BUSINESS_MODEL_HYBRID;

export interface CorporateCatalogItem {
  name: string;
  description: string;
}

export interface FirmographicLookup {
  id: string;
  search_query: string;
  company_name: string;
  website?: string;
  logo_url?: string;
  contact_person?: string;
  contact_details?: string;
  location?: string;
  business_model: BusinessModel;
  products?: CorporateCatalogItem[];
  services?: CorporateCatalogItem[];
  verified: boolean;
  created_at: string;
}

export interface RecentSearchItem {
  id: string;
  search_query: string;
  company_name: string;
  website?: string;
  searched_at: string;
}

export interface RecentSearchesResponse {
  searches: RecentSearchItem[];
}

// Client-side-only staged progress labels shown while a fresh (cache-miss)
// lookup is in flight — the backend endpoint is synchronous, so these are a
// simulated timer progression, not real backend-pushed stage events (see the
// plan's "Other design decisions" section for why).
export const SEARCH_STAGE_IDLE = "idle";
export const SEARCH_STAGE_RESEARCHING = "researching";
export const SEARCH_STAGE_VERIFYING = "verifying";
export const SEARCH_STAGE_ALMOST_DONE = "almost_done";

export type SearchStage =
  | typeof SEARCH_STAGE_IDLE
  | typeof SEARCH_STAGE_RESEARCHING
  | typeof SEARCH_STAGE_VERIFYING
  | typeof SEARCH_STAGE_ALMOST_DONE;

export const SEARCH_STAGE_LABELS: Record<SearchStage, string> = {
  [SEARCH_STAGE_IDLE]: "",
  [SEARCH_STAGE_RESEARCHING]: "Researching",
  [SEARCH_STAGE_VERIFYING]: "Verifying",
  [SEARCH_STAGE_ALMOST_DONE]: "Almost done",
};

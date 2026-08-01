import { create } from "zustand";
import {
  SEARCH_STAGE_IDLE,
  SEARCH_STAGE_RESEARCHING,
  type FirmographicLookup,
  type RecentSearchItem,
  type SearchStage,
} from "@/app/types/companySearch";

interface CompanySearchState {
  query: string;
  isSearching: boolean;
  stage: SearchStage;
  lookupResult: FirmographicLookup | null;
  recentSearches: RecentSearchItem[];
  error: string | null;

  setQuery: (query: string) => void;
  // Returns false (and changes nothing) if a search is already in flight —
  // the single guard that makes a double-click/double-Enter a no-op instead
  // of a duplicate request, enforced here rather than only via a disabled
  // button so any caller gets the same protection.
  beginSearch: (query: string) => boolean;
  setStage: (stage: SearchStage) => void;
  completeSearch: (result: FirmographicLookup) => void;
  failSearch: (message: string) => void;
  setRecentSearches: (searches: RecentSearchItem[]) => void;
}

export const useCompanySearchStore = create<CompanySearchState>((set, get) => ({
  query: "",
  isSearching: false,
  stage: SEARCH_STAGE_IDLE,
  lookupResult: null,
  recentSearches: [],
  error: null,

  setQuery: (query) => set({ query }),

  beginSearch: (query) => {
    if (get().isSearching || query.trim() === "") return false;
    set({
      isSearching: true,
      stage: SEARCH_STAGE_RESEARCHING,
      error: null,
      lookupResult: null,
    });
    return true;
  },

  setStage: (stage) => set({ stage }),

  completeSearch: (result) =>
    set({ isSearching: false, stage: SEARCH_STAGE_IDLE, lookupResult: result }),

  failSearch: (message) =>
    set({ isSearching: false, stage: SEARCH_STAGE_IDLE, error: message }),

  setRecentSearches: (searches) => set({ recentSearches: searches }),
}));

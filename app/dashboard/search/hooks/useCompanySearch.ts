"use client";

import { useCallback, useEffect, useRef } from "react";
import { api } from "@/app/lib/api";
import { useCompanySearchStore } from "@/app/store/companySearchStore";
import {
  SEARCH_STAGE_ALMOST_DONE,
  SEARCH_STAGE_VERIFYING,
  type FirmographicLookup,
  type RecentSearchesResponse,
} from "@/app/types/companySearch";

// The lookup endpoint is synchronous (see backend plan) — these delays just
// advance the displayed label on a timer to give feedback during whatever
// the real cache-miss pipeline is actually doing (search -> structuring ->
// verification), rather than reflecting real backend-pushed stage events.
const STAGE_VERIFYING_DELAY_MS = 3500;
const STAGE_ALMOST_DONE_DELAY_MS = 7000;

// Owns the actual GET /companies/lookup call, the recent-searches list, and
// the stage-simulation timer — kept out of page.tsx/SearchBar so those stay
// pure presentation.
export function useCompanySearch() {
  const beginSearch = useCompanySearchStore((s) => s.beginSearch);
  const setStage = useCompanySearchStore((s) => s.setStage);
  const completeSearch = useCompanySearchStore((s) => s.completeSearch);
  const failSearch = useCompanySearchStore((s) => s.failSearch);
  const setRecentSearches = useCompanySearchStore((s) => s.setRecentSearches);

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const loadRecentSearches = useCallback(async () => {
    try {
      const result = (await api.get("/companies/recent-searches")) as unknown as RecentSearchesResponse;
      setRecentSearches(result.searches ?? []);
    } catch {
      // History is a nice-to-have for the pill row — a failed fetch just
      // leaves it empty instead of blocking the rest of the page.
    }
  }, [setRecentSearches]);

  useEffect(() => {
    loadRecentSearches();
  }, [loadRecentSearches]);

  const search = useCallback(
    async (rawQuery: string) => {
      const query = rawQuery.trim();
      if (!beginSearch(query)) return;

      clearTimers();
      timers.current.push(setTimeout(() => setStage(SEARCH_STAGE_VERIFYING), STAGE_VERIFYING_DELAY_MS));
      timers.current.push(setTimeout(() => setStage(SEARCH_STAGE_ALMOST_DONE), STAGE_ALMOST_DONE_DELAY_MS));

      try {
        const result = (await api.get("/companies/lookup", {
          params: { q: query },
        })) as unknown as FirmographicLookup;
        clearTimers();
        completeSearch(result);
        loadRecentSearches();
      } catch (err) {
        clearTimers();
        failSearch(err instanceof Error ? err.message : "Failed to look up this company. Please try again.");
      }
    },
    [beginSearch, setStage, completeSearch, failSearch, loadRecentSearches],
  );

  return { search };
}

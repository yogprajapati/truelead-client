"use client";

import { useCompanySearchStore } from "@/app/store/companySearchStore";
import { useCompanySearch } from "@/app/dashboard/search/hooks/useCompanySearch";
import SearchBar from "@/app/dashboard/search/components/SearchBar";
import SearchProgress from "@/app/dashboard/search/components/SearchProgress";
import RecentSearchesRow from "@/app/dashboard/search/components/RecentSearchesRow";
import CompanyResultCard from "@/app/dashboard/search/components/CompanyResultCard";

// The B2B Search Module: a cache-first company lookup. Every piece of
// mutable state (isSearching/stage/lookupResult/recentSearches/error) is
// read via an atomic Zustand selector, per this project's store convention —
// no destructuring the whole store hook.
export default function SearchPage() {
  const isSearching = useCompanySearchStore((s) => s.isSearching);
  const stage = useCompanySearchStore((s) => s.stage);
  const lookupResult = useCompanySearchStore((s) => s.lookupResult);
  const recentSearches = useCompanySearchStore((s) => s.recentSearches);
  const error = useCompanySearchStore((s) => s.error);

  const { search } = useCompanySearch();

  return (
    <section aria-labelledby="search-heading" className="flex h-full flex-col gap-6">
      <div>
        <h1 id="search-heading" className="text-2xl font-bold text-foreground">
          Search
        </h1>
        <p className="mt-1 text-sm text-foreground/70">
          Look up a company by name to pull a structured, verified firmographic profile.
        </p>
      </div>

      <SearchBar isSearching={isSearching} onSearch={search} />

      <RecentSearchesRow searches={recentSearches} onSelect={search} />

      {isSearching && <SearchProgress stage={stage} />}

      {error && (
        <p role="alert" className="rounded-DEFAULT border border-primary/30 bg-primary/10 px-3 py-2 text-sm text-primary">
          {error}
        </p>
      )}

      {lookupResult && !isSearching && <CompanyResultCard company={lookupResult} />}
    </section>
  );
}

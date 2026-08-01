import type { RecentSearchItem } from "@/app/types/companySearch";

interface RecentSearchesRowProps {
  searches: RecentSearchItem[];
  onSelect: (query: string) => void;
}

// Horizontal, scrollable pill row of the caller's own past searches —
// clicking a pill re-runs that exact query (a fresh compile if it's since
// expired, an instant cache hit otherwise).
export default function RecentSearchesRow({ searches, onSelect }: RecentSearchesRowProps) {
  if (searches.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-foreground/50">Recent Searches</h2>
      <div className="scrollbar-hide flex gap-2 overflow-x-auto pb-1">
        {searches.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.search_query)}
            className="flex-shrink-0 rounded-full border border-border bg-background px-4 py-1.5 text-sm text-foreground/80 hover:border-primary hover:text-primary"
          >
            {item.company_name || item.search_query}
          </button>
        ))}
      </div>
    </div>
  );
}

import { SEARCH_STAGE_IDLE, SEARCH_STAGE_LABELS, type SearchStage } from "@/app/types/companySearch";

interface SearchProgressProps {
  stage: SearchStage;
}

// The client-side simulated stage indicator shown while a fresh (cache-miss)
// lookup is in flight — see useCompanySearch's timer. Renders nothing once
// the stage returns to idle (search finished or never started).
export default function SearchProgress({ stage }: SearchProgressProps) {
  if (stage === SEARCH_STAGE_IDLE) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center gap-3 rounded-DEFAULT border border-border bg-muted px-4 py-3"
    >
      <span className="h-4 w-4 flex-shrink-0 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
      <span className="text-sm font-medium text-foreground/70">{SEARCH_STAGE_LABELS[stage]}...</span>
    </div>
  );
}

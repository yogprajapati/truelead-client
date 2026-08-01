import {
  REVIEW_STATUS_APPROVED,
  REVIEW_STATUS_PENDING,
  REVIEW_STATUS_REJECTED,
} from "@/app/types/leads";

interface ReviewStatusBadgeProps {
  reviewStatus?: string;
}

const STYLES: Record<string, string> = {
  [REVIEW_STATUS_APPROVED]: "border-success/30 bg-success/10 text-success",
  [REVIEW_STATUS_REJECTED]: "border-primary/30 bg-primary/10 text-primary",
  [REVIEW_STATUS_PENDING]: "border-warning/30 bg-warning/10 text-warning",
};

const LABELS: Record<string, string> = {
  [REVIEW_STATUS_APPROVED]: "Approved",
  [REVIEW_STATUS_REJECTED]: "Rejected",
  [REVIEW_STATUS_PENDING]: "Pending",
};

const DEFAULT_STYLE = "border-dashed border-border text-foreground/70";
const DEFAULT_LABEL = "Not reviewed";

// Single source of truth for review-status color coding (Approved = green,
// Pending = yellow, Rejected = red — reusing the theme's existing red
// --primary token rather than a second red), shared by the Leads table and
// the Reports list so the two never drift into different color schemes.
export default function ReviewStatusBadge({ reviewStatus }: ReviewStatusBadgeProps) {
  const style = (reviewStatus && STYLES[reviewStatus]) || DEFAULT_STYLE;
  const label = (reviewStatus && LABELS[reviewStatus]) || DEFAULT_LABEL;

  return (
    <span className={`inline-block rounded-DEFAULT border px-2 py-0.5 text-xs font-medium ${style}`}>
      {label}
    </span>
  );
}

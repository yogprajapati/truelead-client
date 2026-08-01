"use client";

import { useEffect, useState } from "react";
import { api } from "@/app/lib/api";
import ReviewStatusBadge from "@/app/components/ReviewStatusBadge";
import EmailComposer from "@/app/dashboard/reports/components/EmailComposer";
import { REVIEW_STATUS_APPROVED, REVIEW_STATUS_REJECTED } from "@/app/types/leads";
import type { LeadReport } from "@/app/types/report";

interface ReportDetailPanelProps {
  leadId: string;
  companyName: string;
  onReviewed: () => void;
}

// The Report + Email view for one selected company, shown directly beside
// ReportsList (no modal, no separate click-through). Single-column,
// full-width layout — Report and Recommendations first, with Approve/
// Reject sitting directly beneath them; the email composer stays hidden
// until Approve is clicked, then takes over the full panel width (never
// squeezed into a side column, which is what caused the earlier subject-line
// clipping).
export default function ReportDetailPanel({ leadId, companyName, onReviewed }: ReportDetailPanelProps) {
  const [report, setReport] = useState<LeadReport | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [isComposing, setIsComposing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setIsLoading(true);
      setLoadError(null);
      setReport(null);
      setIsComposing(false);
      try {
        const result = (await api.get(`/leads/${leadId}/report`)) as unknown as LeadReport;
        if (!cancelled) setReport(result);
      } catch {
        if (!cancelled) setLoadError("This lead's report isn't available yet.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [leadId]);

  const submitReview = async (action: "approve" | "reject", editedEmailDraft?: string) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const payload: { action: "approve" | "reject"; edited_email_draft?: string } = { action };
      if (editedEmailDraft) payload.edited_email_draft = editedEmailDraft;
      await api.post(`/leads/${leadId}/review`, payload);
      onReviewed();
    } catch (err) {
      // Surfaces the backend's actual message when there is one (e.g. "this
      // lead has already been reviewed" — see reviewLead's 409) rather than
      // a generic fallback that would hide why the request was rejected.
      setSubmitError(err instanceof Error ? err.message : "Failed to record your decision. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-DEFAULT border border-border bg-background">
      <div className="border-b border-border px-6 py-4">
        <h2 className="text-lg font-bold text-foreground">{companyName}</h2>
      </div>

      {isLoading && <p className="px-6 py-8 text-sm text-foreground/50">Loading report...</p>}
      {loadError && (
        <p role="alert" className="px-6 py-8 text-sm text-primary">
          {loadError}
        </p>
      )}

      {report && (
        <div className="flex flex-col gap-4 p-6">
          {submitError && (
            <p role="alert" className="rounded-DEFAULT border border-primary/30 bg-primary/10 px-3 py-2 text-sm text-primary">
              {submitError}
            </p>
          )}

          <section className="rounded-DEFAULT border border-border bg-muted p-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground/50">
              Report
            </h3>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-foreground/80">
              {report.report_body || "No report body available."}
            </p>
          </section>

          <section className="rounded-DEFAULT border border-border bg-muted p-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground/50">
              Recommendations
            </h3>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-foreground/80">
              {report.recommendations || "No recommendations available."}
            </p>
          </section>

          {report.review_status === REVIEW_STATUS_APPROVED || report.review_status === REVIEW_STATUS_REJECTED ? (
            // Already decided — no Approve/Reject shown at all, so there's
            // no button left to click that would re-trigger the review API
            // for a lead that's already been approved/rejected.
            <div className="flex items-center justify-between border-t border-border pt-4">
              <p className="text-sm text-foreground/60">This lead has already been reviewed.</p>
              <ReviewStatusBadge reviewStatus={report.review_status} />
            </div>
          ) : isComposing ? (
            <EmailComposer
              companyName={companyName}
              initialEmailDraft={report.email_draft ?? ""}
              isSubmitting={isSubmitting}
              onCancel={() => setIsComposing(false)}
              onApprove={(subject, body) => submitReview("approve", `Subject: ${subject}\n\n${body}`)}
            />
          ) : (
            <div className="flex justify-end gap-3 border-t border-border pt-4">
              <button
                type="button"
                onClick={() => submitReview("reject")}
                disabled={isSubmitting}
                className="rounded-DEFAULT border border-border px-5 py-2.5 text-sm font-semibold text-foreground/70 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => setIsComposing(true)}
                disabled={isSubmitting}
                className="rounded-DEFAULT bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
              >
                Approve
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

"use client";

interface SendConfirmationDialogProps {
  to: string;
  subject: string;
  body: string;
  isSubmitting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

// The "Explicit Outbound Confirmation Overlay": a deliberate second step
// before an Approve decision is recorded, showing exactly the current
// edited To/Subject/Body - never the original, unedited draft - so
// approval always confirms what the user actually composed. No email is
// actually dispatched here (no send provider is wired up yet); this
// overlay gates the review-status change itself.
export default function SendConfirmationDialog({
  to,
  subject,
  body,
  isSubmitting,
  onConfirm,
  onCancel,
}: SendConfirmationDialogProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="send-confirm-heading"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/40 p-4"
    >
      <div className="flex max-h-[85vh] w-full max-w-xl flex-col gap-4 overflow-auto rounded-DEFAULT border border-border bg-background p-6 shadow-lg">
        <h2 id="send-confirm-heading" className="text-lg font-bold text-foreground">
          Verify sending this tailored copy to the target enterprise via your configured system
          account?
        </h2>

        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-DEFAULT border border-border bg-muted p-3 text-sm">
          <dt className="font-semibold text-foreground/70">To</dt>
          <dd className="text-foreground">{to || "(not specified)"}</dd>
          <dt className="font-semibold text-foreground/70">Subject</dt>
          <dd className="text-foreground">{subject || "(no subject)"}</dd>
        </dl>

        <div className="max-h-64 overflow-auto whitespace-pre-wrap rounded-DEFAULT border border-border p-3 text-sm text-foreground/80">
          {body || "No email body written."}
        </div>

        <p className="text-xs text-foreground/50">
          This confirms the approval decision and saves your edits — no message is dispatched by
          this action yet.
        </p>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-DEFAULT border border-border px-4 py-2 text-sm text-foreground/70 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Back to editing
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isSubmitting}
            className="rounded-DEFAULT bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Confirming..." : "Confirm Approval"}
          </button>
        </div>
      </div>
    </div>
  );
}

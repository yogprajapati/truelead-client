"use client";

import { useState } from "react";
import SendConfirmationDialog from "@/app/dashboard/reports/components/SendConfirmationDialog";

interface EmailComposerProps {
  companyName: string;
  initialEmailDraft: string;
  isSubmitting: boolean;
  onApprove: (subject: string, body: string) => void;
  onCancel: () => void;
}

// Splits a "Subject: ..." leading line (see backend/workflow/agents.go's
// RecommendationAgent instruction) off the rest of the email body, so the
// composer can pre-fill separate Subject/Body fields instead of one blob.
function splitSubject(emailDraft: string): { subject: string; body: string } {
  const lines = emailDraft.split("\n");
  if (lines[0]?.toLowerCase().startsWith("subject:")) {
    return {
      subject: lines[0].slice(lines[0].indexOf(":") + 1).trim(),
      body: lines.slice(1).join("\n").trim(),
    };
  }
  return { subject: "", body: emailDraft };
}

// The Gmail-style compose experience: editable To/Subject/Body, prefilled
// from the AI-generated draft but never locked — a salesperson reviewing
// this can rewrite any part of it before deciding. Only shown once the
// user has already clicked Approve on the report itself (see
// ReportDetailPanel) — this component is purely about composing/editing,
// not deciding. The actual submission happens one level up, only after
// SendConfirmationDialog's explicit confirmation.
export default function EmailComposer({
  companyName,
  initialEmailDraft,
  isSubmitting,
  onApprove,
  onCancel,
}: EmailComposerProps) {
  const initial = splitSubject(initialEmailDraft);
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState(initial.subject);
  const [body, setBody] = useState(initial.body);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="flex flex-col gap-4 rounded-DEFAULT border border-border bg-background p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground/50">
          Compose Outreach Email
        </h3>
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="text-xs font-medium text-foreground/50 hover:text-foreground disabled:cursor-not-allowed"
        >
          Cancel
        </button>
      </div>

      <div className="rounded-DEFAULT border border-border">
        <label className="flex items-center gap-3 border-b border-border px-4 py-3">
          <span className="w-16 shrink-0 text-xs font-semibold text-foreground/50">To</span>
          <input
            type="email"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="Type the recipient's email address (none on file)"
            className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-foreground/30"
          />
        </label>
        <label className="flex items-center gap-3 border-b border-border px-4 py-3">
          <span className="w-16 shrink-0 text-xs font-semibold text-foreground/50">Subject</span>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm font-medium text-foreground outline-none"
          />
        </label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={14}
          className="w-full resize-y bg-transparent px-4 py-3 text-sm leading-relaxed text-foreground outline-none"
        />
      </div>

      <p className="text-xs text-foreground/50">
        No recipient email is on file for {companyName} — the To field above is for your own
        reference and isn&apos;t required to approve.
      </p>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowConfirm(true)}
          disabled={isSubmitting}
          className="rounded-DEFAULT bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : "Confirm & Approve"}
        </button>
      </div>

      {showConfirm && (
        <SendConfirmationDialog
          to={to}
          subject={subject}
          body={body}
          isSubmitting={isSubmitting}
          onConfirm={() => onApprove(subject, body)}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </div>
  );
}

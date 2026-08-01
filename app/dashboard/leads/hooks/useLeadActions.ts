"use client";

import { useState } from "react";
import { api } from "@/app/lib/api";

interface UseLeadActionsOptions {
  // Called once a retry/delete actually lands server-side, so the page
  // can refetch the (now-changed) lead list/stats — mirrors
  // useBatchUpload's onUploaded.
  onChanged: () => void;
}

// Per-lead retry/delete state, keyed by lead_id so acting on one row never
// disables or shows an error on any other row. Both actions hit an
// idempotent backend endpoint (see truelead-backend/handlers/enrichment.go's
// retryLead/deleteLead) — a double-click here just surfaces that
// endpoint's own 409/404 as this row's error message, never a duplicate
// enrichment run or a crash.
export function useLeadActions({ onChanged }: UseLeadActionsOptions) {
  const [pendingLeadId, setPendingLeadId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const clearError = (leadId: string) => {
    setErrors((prev) => {
      if (!(leadId in prev)) return prev;
      const next = { ...prev };
      delete next[leadId];
      return next;
    });
  };

  const retryLead = async (leadId: string) => {
    setPendingLeadId(leadId);
    clearError(leadId);
    try {
      await api.post(`/leads/${leadId}/retry`);
      onChanged();
    } catch (err) {
      setErrors((prev) => ({ ...prev, [leadId]: err instanceof Error ? err.message : "Retry failed." }));
    } finally {
      setPendingLeadId(null);
    }
  };

  const deleteLead = async (leadId: string) => {
    setPendingLeadId(leadId);
    clearError(leadId);
    try {
      await api.delete(`/leads/${leadId}`);
      onChanged();
    } catch (err) {
      setErrors((prev) => ({ ...prev, [leadId]: err instanceof Error ? err.message : "Delete failed." }));
    } finally {
      setPendingLeadId(null);
    }
  };

  return {
    // Only one row can be in flight at a time from this hook's own
    // perspective (each action awaits before the next can start), so a
    // single pendingLeadId is enough to know which row's buttons to disable.
    pendingLeadId,
    errors,
    retryLead,
    deleteLead,
  };
}

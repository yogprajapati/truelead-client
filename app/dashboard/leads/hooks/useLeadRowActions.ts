"use client";

import { useState } from "react";
import { useLeadsStore } from "@/app/store/leadsStore";
import { MAX_MANUAL_LEAD_RETRIES, type LeadListItem } from "@/app/types/leads";

interface UseLeadRowActionsArgs {
  lead: LeadListItem;
  onDelete: (leadId: string) => void;
}

// One row's live status + delete-confirmation UI state (distinct from
// useLeadActions, which owns the actual retry/delete API calls at the page
// level) — extracted here so LeadRow (the <table> row) and LeadCard (the
// <md mobile stacked-card equivalent) share identical behavior instead of
// each re-implementing the confirm/cancel/retry-eligibility logic.
export function useLeadRowActions({ lead, onDelete }: UseLeadRowActionsArgs) {
  const liveStatus = useLeadsStore((s) => s.leadStatuses[lead.lead_id]);
  const status = liveStatus ?? lead.status;
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const canRetry = status === "failed" && (lead.manual_retry_count ?? 0) < MAX_MANUAL_LEAD_RETRIES;

  const requestDelete = () => setConfirmingDelete(true);
  const cancelDelete = () => setConfirmingDelete(false);
  const confirmDelete = () => {
    setConfirmingDelete(false);
    onDelete(lead.lead_id);
  };

  return { status, canRetry, confirmingDelete, requestDelete, cancelDelete, confirmDelete };
}

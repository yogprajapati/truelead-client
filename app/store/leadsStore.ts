import { create } from "zustand";
import {
  EVENT_TYPE_BATCH_COMPLETE,
  EVENT_TYPE_LEAD_COMPLETE,
  type LiveEvent,
} from "@/app/types/events";

// Populated entirely from live SSE events (see app/lib/eventStream.ts), not
// fetched directly — keyed by lead_id/batch_id so a future lead-table
// component (Phase 3) can select just the one row's status
// (`useLeadsStore((s) => s.leadStatuses[leadId])`) and re-render only that
// row instead of the whole list on every event.
interface LeadsState {
  leadStatuses: Record<string, string>;
  batchStatuses: Record<string, string>;
  applyEvent: (event: LiveEvent) => void;
}

export const useLeadsStore = create<LeadsState>((set) => ({
  leadStatuses: {},
  batchStatuses: {},
  applyEvent: (event) =>
    set((state) => {
      if (event.type === EVENT_TYPE_LEAD_COMPLETE && event.lead_id) {
        return {
          leadStatuses: { ...state.leadStatuses, [event.lead_id]: event.status },
        };
      }
      if (event.type === EVENT_TYPE_BATCH_COMPLETE) {
        return {
          batchStatuses: { ...state.batchStatuses, [event.batch_id]: event.status },
        };
      }
      return {};
    }),
}));

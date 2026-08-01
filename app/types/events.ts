// Mirrors backend workflow.Event (backend/workflow/event_broker.go) — the
// small, structured notification pushed over the SSE stream in
// app/lib/eventStream.ts, never a full lead/batch document.
export const EVENT_TYPE_LEAD_COMPLETE = "LEAD_COMPLETE";
export const EVENT_TYPE_BATCH_COMPLETE = "BATCH_COMPLETE";

export interface LiveEvent {
  type: typeof EVENT_TYPE_LEAD_COMPLETE | typeof EVENT_TYPE_BATCH_COMPLETE;
  batch_id: string;
  lead_id?: string;
  status: string;
}

// Shape of the `data` field of the success envelope for POST /events/ticket.
export interface EventsTicketResponse {
  ticket: string;
}

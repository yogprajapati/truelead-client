"use client";

import { useEffect, useRef } from "react";
import { api, API_BASE_URL } from "@/app/lib/api";
import { useAuthStore } from "@/app/store/authStore";
import { useLeadsStore } from "@/app/store/leadsStore";
import type { EventsTicketResponse, LiveEvent } from "@/app/types/events";

const RECONNECT_DELAY_MS = 3000;

// Opens a single, shared Server-Sent Events connection for batch/lead
// status updates — the zero-polling replacement for setInterval-based
// refetching. Mount once per authenticated session (see
// app/dashboard/layout.tsx); events flow straight into useLeadsStore, so
// any component reading from that store re-renders only when its own
// lead/batch actually changes, not on a timer.
//
// EventSource can't send an Authorization header, so each connection
// attempt first exchanges the normal access token for a one-time ticket
// (POST /events/ticket) and puts that in the stream URL instead — see
// backend/services/sse_ticket.go for why this is safer than putting the
// real access token in a URL. A ticket is single-use, so reconnecting
// after a drop always fetches a fresh one; EventSource's own built-in
// retry is not used for that reason.
export function useEventStream() {
  const status = useAuthStore((s) => s.status);
  const applyEvent = useLeadsStore((s) => s.applyEvent);
  const sourceRef = useRef<EventSource | null>(null);

  useEffect(() => {
    if (status !== "authenticated") return;

    let stopped = false;
    let reconnectTimer: ReturnType<typeof setTimeout> | undefined;

    const connect = async () => {
      if (stopped) return;
      try {
        const { ticket } = (await api.post("/events/ticket")) as unknown as EventsTicketResponse;
        if (stopped) return;

        const source = new EventSource(`${API_BASE_URL}/events?ticket=${ticket}`);
        sourceRef.current = source;

        source.onmessage = (message: MessageEvent<string>) => {
          try {
            applyEvent(JSON.parse(message.data) as LiveEvent);
          } catch {
            // Malformed event payload — ignore rather than crash the stream.
          }
        };

        source.onerror = () => {
          source.close();
          if (!stopped) reconnectTimer = setTimeout(connect, RECONNECT_DELAY_MS);
        };
      } catch {
        if (!stopped) reconnectTimer = setTimeout(connect, RECONNECT_DELAY_MS);
      }
    };

    connect();

    return () => {
      stopped = true;
      clearTimeout(reconnectTimer);
      sourceRef.current?.close();
      sourceRef.current = null;
    };
  }, [status, applyEvent]);
}

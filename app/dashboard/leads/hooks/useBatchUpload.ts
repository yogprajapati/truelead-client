"use client";

import { useState } from "react";
import { api } from "@/app/lib/api";
import { previewCsvFile } from "@/app/lib/csvPreview";
import type { CsvPreview } from "@/app/types/upload";

interface UploadBatchResponse {
  batch_id: string;
  total_leads: number;
  duplicate_count: number;
  warnings: string[] | null;
}

interface UseBatchUploadOptions {
  // Called once a batch has actually been created server-side, so the
  // page can refetch the (now-changed) lead list/stats.
  onUploaded: () => void;
}

// Orchestrates Phase 4's flow end to end: pick a file -> (CSV only)
// preview its first 5 rows entirely client-side -> on confirmation,
// upload with a freshly generated X-Idempotency-Key. Kept as its own hook
// (not inlined in the leads page) since the page already owns a fair
// amount of filter/pagination state — this isolates the upload
// state machine from that.
export function useBatchUpload({ onUploaded }: UseBatchUploadOptions) {
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<CsvPreview | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelected = async (file: File) => {
    setError(null);

    // Client-side preview is CSV-only (PapaParse doesn't parse
    // .xlsx/.xls) — matching this phase's literal "client-side CSV
    // parsing" scope. Excel files skip straight to upload; the backend
    // still parses/validates them exactly as it always has.
    if (!file.name.toLowerCase().endsWith(".csv")) {
      await uploadFile(file);
      return;
    }

    try {
      const csvPreview = await previewCsvFile(file);
      setPendingFile(file);
      setPreview(csvPreview);
    } catch {
      setError("Could not read that file as CSV. Please check its formatting and try again.");
    }
  };

  const uploadFile = async (file: File) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const uploaded = (await api.post("/batches/upload", formData, {
        headers: { "X-Idempotency-Key": crypto.randomUUID() },
      })) as unknown as UploadBatchResponse;

      // "Confirm & Process Batch" means exactly that - process, not just
      // store. A batch with at least one usable lead is started
      // immediately; the Phase 4 preview dialog the user just confirmed
      // already served as the "review before committing" checkpoint, so
      // there's no separate manual start step in this UI.
      if (uploaded.total_leads > 0) {
        await api.post(`/batches/${uploaded.batch_id}/start`);
      }

      setPendingFile(null);
      setPreview(null);
      onUploaded();
    } catch {
      setError("Upload failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const confirmUpload = () => {
    if (pendingFile) uploadFile(pendingFile);
  };

  const cancelPreview = () => {
    setPendingFile(null);
    setPreview(null);
  };

  return {
    pendingFile,
    preview,
    isSubmitting,
    error,
    handleFileSelected,
    confirmUpload,
    cancelPreview,
  };
}

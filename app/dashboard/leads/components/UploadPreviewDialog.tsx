"use client";

import type { CsvPreview } from "@/app/types/upload";

interface UploadPreviewDialogProps {
  fileName: string;
  preview: CsvPreview;
  isSubmitting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

// The "Local Stream Verification Dialog" + "Structural Verification Grid":
// shows exactly what the first 5 rows of the chosen file look like, which
// columns map to which lead field (mirroring the backend's own column
// recognition — see app/lib/csvPreview.ts), and flags likely data-quality
// conflicts, all before a single byte reaches the network.
export default function UploadPreviewDialog({
  fileName,
  preview,
  isSubmitting,
  onConfirm,
  onCancel,
}: UploadPreviewDialogProps) {
  const conflictCount = preview.rows.reduce(
    (total, row) => total + row.cells.filter((cell) => cell.hasConflict).length,
    0,
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-preview-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4"
    >
      <div className="flex max-h-[85vh] w-full max-w-3xl flex-col gap-4 rounded-DEFAULT border border-border bg-background p-6 shadow-lg">
        <div>
          <h2 id="upload-preview-heading" className="text-lg font-bold text-foreground">
            Confirm batch: {fileName}
          </h2>
          <p className="mt-1 text-sm text-foreground/70">
            Showing the first {preview.rows.length} row{preview.rows.length === 1 ? "" : "s"}.
            {conflictCount > 0 && (
              <span className="ml-1 font-medium text-primary">
                {conflictCount} potential issue{conflictCount === 1 ? "" : "s"} highlighted below.
              </span>
            )}
          </p>
        </div>

        <div className="overflow-auto rounded-DEFAULT border border-border">
          <table className="w-full min-w-[480px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted">
                {preview.columns.map((col) => (
                  <th key={col.header} className="px-3 py-2 align-top">
                    <p className="font-semibold text-foreground">{col.header}</p>
                    <p className="text-xs font-normal text-foreground/50">
                      {col.field ? `Maps to "${col.field}"` : "Unrecognized — ignored"}
                    </p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {preview.rows.map((row, i) => (
                <tr key={i} className="border-b border-border last:border-0">
                  {row.cells.map((cell, j) => (
                    <td
                      key={j}
                      className={`px-3 py-2 ${
                        cell.hasConflict
                          ? "bg-primary/10 text-primary"
                          : "text-foreground/70"
                      }`}
                    >
                      {cell.value || <span className="italic text-foreground/30">empty</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-DEFAULT border border-border px-4 py-2 text-sm text-foreground/70 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isSubmitting}
            className="rounded-DEFAULT bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Processing..." : "Confirm & Process Batch"}
          </button>
        </div>
      </div>
    </div>
  );
}

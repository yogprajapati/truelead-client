import Papa from "papaparse";
import type { ColumnMapping, CsvPreview, LeadField, PreviewCell } from "@/app/types/upload";

// Mirrors backend/services/file_service.go's columnAliases exactly, so
// this preview's "expected content mapping" reflects what the backend
// will actually recognize, not an independent guess that could disagree
// with it.
const COLUMN_ALIASES: Record<LeadField, string[]> = {
  company_name: ["company name", "company", "companyname"],
  contact_person: ["contact person", "contact", "contactperson"],
  website: ["website", "web site", "url"],
  gst_number: ["gst number", "gst", "gstno", "gstin"],
  linkedin_url: ["linkedin", "linkedin url", "linkedin/fb"],
  facebook_url: ["facebook", "facebook url", "fb"],
};

function matchField(header: string): LeadField | null {
  const normalized = header.trim().toLowerCase();
  for (const [field, aliases] of Object.entries(COLUMN_ALIASES) as [LeadField, string[]][]) {
    if (aliases.includes(normalized)) return field;
  }
  return null;
}

// Lightweight, client-side-only heuristics flagging likely data-quality
// issues before upload — never a hard validation the parse blocks on
// server-side; the backend's own tolerant row-skipping (see
// ParseUploadedFileStreaming) remains the actual source of truth.
function hasConflict(field: LeadField | null, value: string): boolean {
  const trimmed = value.trim();
  if (field === "company_name") return trimmed === "";
  if (field === "website" || field === "linkedin_url" || field === "facebook_url") {
    return trimmed !== "" && !trimmed.includes(".");
  }
  if (field === "gst_number") {
    return trimmed !== "" && trimmed.replace(/\s/g, "").length !== 15;
  }
  return false;
}

const PREVIEW_ROW_COUNT = 5;

// Parses only the first PREVIEW_ROW_COUNT data rows of a CSV file, fully
// client-side (PapaParse's `preview` option stops reading once that many
// rows are parsed — it does not read the rest of the file into memory),
// before any network request is made.
export function previewCsvFile(file: File): Promise<CsvPreview> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      preview: PREVIEW_ROW_COUNT,
      complete: (result) => {
        const headers = result.meta.fields ?? [];
        const columns: ColumnMapping[] = headers.map((header) => ({
          header,
          field: matchField(header),
        }));

        const rows = result.data.map((row) => ({
          cells: headers.map((header): PreviewCell => {
            const field = matchField(header);
            const value = row[header] ?? "";
            return { value, hasConflict: hasConflict(field, value) };
          }),
        }));

        resolve({ columns, rows, totalRowsInFile: null });
      },
      error: (error: Error) => reject(error),
    });
  });
}

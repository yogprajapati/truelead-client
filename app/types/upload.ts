// Client-side CSV preview types — mirrors the column recognition
// backend/services/file_service.go's columnAliases performs server-side,
// so the preview dialog's "expected content mapping" reflects exactly
// what the backend will actually do with the file, not a separate guess.
export type LeadField =
  | "company_name"
  | "contact_person"
  | "website"
  | "gst_number"
  | "linkedin_url"
  | "facebook_url";

export interface PreviewCell {
  value: string;
  hasConflict: boolean;
}

export interface PreviewRow {
  cells: PreviewCell[];
}

export interface ColumnMapping {
  header: string;
  field: LeadField | null; // null = unrecognized column, ignored server-side too
}

export interface CsvPreview {
  columns: ColumnMapping[];
  rows: PreviewRow[];
  totalRowsInFile: number | null; // null when PapaParse can't report it without a full parse
}

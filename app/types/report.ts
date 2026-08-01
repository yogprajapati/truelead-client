// Mirrors backend models.Report (backend/models/report.go) — the JSON
// shape returned by GET /api/v1/leads/:id/report.
export interface LeadReport {
  id: string;
  lead_id: string;
  batch_id: string;
  generated_at: string;
  report_body?: string;
  recommendations?: string;
  email_draft?: string;
  review_status: string;
}

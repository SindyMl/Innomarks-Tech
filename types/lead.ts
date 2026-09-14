/* ------------------------------------------------------------------ */
/*  types/lead.ts                                                       */
/*  Single source of truth for the Lead shape, shared by the public     */
/*  lead form, the /api/leads route and the admin dashboard — as        */
/*  required, both sides consume this exact type for consistency.       */
/* ------------------------------------------------------------------ */

/** Status values for a lead, in pipeline order. Order matters — the admin UI renders them in this sequence. */
export const LEAD_STATUSES = [
  "New",
  "In Review",
  "Contacted",
  "Proposal Sent",
  "Negotiation",
  "Won",
  "Lost",
  "On Hold",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

/** Budget ranges offered on the Project Discovery form (South African Rand). */
export const BUDGET_RANGES = [
  "Under R50k",
  "R50k–R150k",
  "R150k–R500k",
  "R500k+",
] as const;

export type BudgetRange = (typeof BUDGET_RANGES)[number];

/** Expected project timelines offered on the Project Discovery form. */
export const TIMELINES = [
  "ASAP",
  "1–3 months",
  "3–6 months",
  "6+ months",
] as const;

export type Timeline = (typeof TIMELINES)[number];

/**
 * How the contact heard about us. `Other` reveals a free-text input on the
 * form; the note is stored alongside the choice in `source_detail`.
 */
export const SOURCES = [
  "Referral",
  "Google Search",
  "LinkedIn",
  "Instagram",
  "Facebook",
  "Networking Event",
  "Other",
] as const;

export type LeadSource = (typeof SOURCES)[number];

/**
 * A lead row in the Supabase `leads` table.
 *
 * `source_detail` stores the free-text answer revealed when the submitter
 * picks "Other" as their source (kept nullable — most rows won't have it).
 */
export interface Lead {
  id: string;
  company_name: string;
  contact_name: string;
  email: string;
  scope_of_work: string;
  budget_range: string;
  timeline: string;
  source: string;
  source_detail: string | null;
  status: LeadStatus;
  created_at: string;
}

/**
 * Payload posted from the Project Discovery form to `/api/leads`.
 * Everything except `source_detail` is required (see `validateLeadInput`).
 */
export interface LeadInput {
  company_name: string;
  contact_name: string;
  email: string;
  scope_of_work: string;
  budget_range: string;
  timeline: string;
  source: string;
  /** Optional free-text note when `source === "Other"`. */
  source_detail?: string | null;
}

/** Validation result returned by `validateLeadInput`. */
export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Server-side mirror of the client-side form validation. The client validates
 * for UX; this re-validates on the server so bad data can never reach Supabase.
 *
 * Rules:
 *  - all fields required except `source_detail`
 *  - email must be a syntactically valid address
 *  - budget_range / timeline / source must be one of the allowed values
 *  - `source_detail` is required *when* source is "Other"
 */
export function validateLeadInput(input: Partial<LeadInput>): ValidationResult {
  const errors: Record<string, string> = {};

  const company = (input.company_name ?? "").trim();
  const contact = (input.contact_name ?? "").trim();
  const email = (input.email ?? "").trim();
  const scope = (input.scope_of_work ?? "").trim();
  const budget = (input.budget_range ?? "").trim();
  const timeline = (input.timeline ?? "").trim();
  const source = (input.source ?? "").trim();
  const sourceDetail = (input.source_detail ?? "").trim();

  if (!company) errors.company_name = "Company name is required.";
  if (!contact) errors.contact_name = "Contact name is required.";
  if (!email) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_RE.test(email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!scope) {
    errors.scope_of_work = "Please describe the scope of work.";
  } else if (scope.length > 2000) {
    errors.scope_of_work = "Please keep the description under 2000 characters.";
  }
  if (!budget) {
    errors.budget_range = "Select an estimated budget range.";
  } else if (!BUDGET_RANGES.includes(budget as BudgetRange)) {
    errors.budget_range = "Invalid budget range.";
  }
  if (!timeline) {
    errors.timeline = "Select a project timeline.";
  } else if (!TIMELINES.includes(timeline as Timeline)) {
    errors.timeline = "Invalid timeline.";
  }
  if (!source) {
    errors.source = "Please tell us how you heard about us.";
  } else if (!SOURCES.includes(source as LeadSource)) {
    errors.source = "Invalid source.";
  } else if (source === "Other" && !sourceDetail) {
    errors.source_detail = "Please tell us where you heard about us.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

/**
 * Guard used when reading rows from Supabase in the admin portal: coerces the
 * raw `status` string into a known `LeadStatus`, falling back to "New" so an
 * unexpected value can never crash the dashboard.
 */
export function normalizeStatus(value: string | null | undefined): LeadStatus {
  const v = (value ?? "").trim();
  return (LEAD_STATUSES as readonly string[]).includes(v)
    ? (v as LeadStatus)
    : "New";
}

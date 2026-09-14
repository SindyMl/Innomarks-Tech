import { LEAD_STATUSES, type LeadStatus } from "@/types/lead";

/**
 * StatusBadge — colour-coded pill for a lead's pipeline status.
 *
 * Statuses are rendered in pipeline order (LEAD_STATUSES). Colour language:
 *   New            → cyan (fresh)
 *   In Review      → blue
 *   Contacted      → indigo
 *   Proposal Sent  → violet
 *   Negotiation    → amber
 *   Won            → green (the one place we lean into the logo green)
 *   Lost           → red
 *   On Hold        → slate
 */
const STYLES: Record<LeadStatus, string> = {
  New: "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
  "In Review": "border-blue-400/30 bg-blue-400/10 text-blue-300",
  Contacted: "border-indigo-400/30 bg-indigo-400/10 text-indigo-300",
  "Proposal Sent": "border-violet-400/30 bg-violet-400/10 text-violet-300",
  Negotiation: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  Won: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  Lost: "border-red-400/30 bg-red-400/10 text-red-300",
  "On Hold": "border-slate-400/30 bg-slate-400/10 text-slate-300",
};

/** Small solid dot used inside the badge for extra status scanning. */
const DOTS: Record<LeadStatus, string> = {
  New: "bg-cyan-400",
  "In Review": "bg-blue-400",
  Contacted: "bg-indigo-400",
  "Proposal Sent": "bg-violet-400",
  Negotiation: "bg-amber-400",
  Won: "bg-emerald-400",
  Lost: "bg-red-400",
  "On Hold": "bg-slate-400",
};

export default function StatusBadge({
  status,
  className = "",
}: {
  status: LeadStatus;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium ${STYLES[status]} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${DOTS[status]}`} aria-hidden="true" />
      {status}
    </span>
  );
}

/** Exposes the ordered status list for select controls (single import site). */
export const STATUS_OPTIONS = LEAD_STATUSES;

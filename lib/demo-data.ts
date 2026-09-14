import type { Lead } from "@/types/lead";

/**
 * Demo leads — ONLY used when NEXT_PUBLIC_DEMO_MODE=true and no Supabase
 * environment variables are configured (e.g. staging previews before the
 * client provisions their Supabase project). The production dashboard always
 * reads from Supabase.
 *
 * Dates are generated relative to "now" so the demo always looks fresh.
 */
const DAY = 24 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;

function daysAgo(days: number, hours = 0): string {
  return new Date(Date.now() - days * DAY - hours * HOUR).toISOString();
}

export const DEMO_LEADS: Lead[] = [
  {
    id: "a1b2c3d4-0001-4000-8000-000000000001",
    company_name: "Meridian Logistics (Pty) Ltd",
    contact_name: "Thandi Mokoena",
    email: "thandi@meridianlogistics.co.za",
    scope_of_work:
      "We run a fleet of 40 trucks with manual paper-based dispatch. Looking for a route optimisation and dispatch portal, plus dashboards for management. Phased rollout preferred — dispatch first, then finance integrations.",
    budget_range: "R150k–R500k",
    timeline: "1–3 months",
    source: "Referral",
    source_detail: null,
    status: "New",
    created_at: daysAgo(0, 3),
  },
  {
    id: "a1b2c3d4-0002-4000-8000-000000000002",
    company_name: "Kalahari Retail Group",
    contact_name: "Sipho Dlamini",
    email: "s.dlamini@kalahariretail.com",
    scope_of_work:
      "Three retail stores on separate stock systems. Need consolidated BI reporting and eventually a single inventory platform. Also interested in demand forecasting.",
    budget_range: "R50k–R150k",
    timeline: "3–6 months",
    source: "Google Search",
    source_detail: null,
    status: "In Review",
    created_at: daysAgo(2, 1),
  },
  {
    id: "a1b2c3d4-0003-4000-8000-000000000003",
    company_name: "Procon Engineering",
    contact_name: "Anneke van Wyk",
    email: "anneke@proconeng.co.za",
    scope_of_work:
      "Quote and proposal workflow is email-based and slow. Want document automation (quotes, invoices) and possibly an AI assistant for drafting technical proposals from our spec sheets.",
    budget_range: "Under R50k",
    timeline: "ASAP",
    source: "Other",
    source_detail: "Saw you at the Metalworking Expo in Johannesburg",
    status: "Contacted",
    created_at: daysAgo(5),
  },
  {
    id: "a1b2c3d4-0004-4000-8000-000000000004",
    company_name: "Nomvula Financial Services",
    contact_name: "Lebo Ndlovu",
    email: "lebo@nomvulafs.co.za",
    scope_of_work:
      "POPIA compliance readiness assessment, followed by a governance framework and security review of our client portal. Ongoing advisory retainer possible.",
    budget_range: "R500k+",
    timeline: "6+ months",
    source: "LinkedIn",
    source_detail: null,
    status: "Proposal Sent",
    created_at: daysAgo(8, 4),
  },
  {
    id: "a1b2c3d4-0005-4000-8000-000000000005",
    company_name: "Brightleaf Hospitality",
    contact_name: "Marc du Plessis",
    email: "marc@brightleaf.co.za",
    scope_of_work:
      "Guest experience app concept — booking, upsells, feedback. Need a feasibility study and MVP build estimate first.",
    budget_range: "R50k–R150k",
    timeline: "3–6 months",
    source: "Networking Event",
    source_detail: null,
    status: "Negotiation",
    created_at: daysAgo(12),
  },
  {
    id: "a1b2c3d4-0006-4000-8000-000000000006",
    company_name: "Zenith Mining Supplies",
    contact_name: "Kagiso Molefe",
    email: "kagiso@zenithmining.co.za",
    scope_of_work:
      "Legacy ERP replacement study — 12 years on the same system, integration debt everywhere. Want an honest build-vs-buy assessment.",
    budget_range: "R150k–R500k",
    timeline: "6+ months",
    source: "Referral",
    source_detail: "Referred by our auditors",
    status: "Won",
    created_at: daysAgo(21),
  },
  {
    id: "a1b2c3d4-0007-4000-8000-000000000007",
    company_name: "Coastal Clear Water",
    contact_name: "Naledi Sithole",
    email: "naledi@coastalclear.co.za",
    scope_of_work:
      "Field service scheduling app for technicians. Budget was postponed to next fiscal year — revisit in Q3.",
    budget_range: "Under R50k",
    timeline: "6+ months",
    source: "Instagram",
    source_detail: null,
    status: "On Hold",
    created_at: daysAgo(30),
  },
  {
    id: "a1b2c3d4-0008-4000-8000-000000000008",
    company_name: "Vertex Property Group",
    contact_name: "Ryan Petersen",
    email: "ryan@vertexproperty.co.za",
    scope_of_work:
      "Wanted a full tenant portal within 6 weeks on a very limited budget — not a fit for this cycle.",
    budget_range: "Under R50k",
    timeline: "ASAP",
    source: "Google Search",
    source_detail: null,
    status: "Lost",
    created_at: daysAgo(44),
  },
];

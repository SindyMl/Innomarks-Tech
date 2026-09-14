import type { Lead, LeadStatus } from "@/types/lead";

/**
 * In-memory demo store — ONLY used when NEXT_PUBLIC_DEMO_MODE=true and no
 * Supabase environment variables are configured (e.g. staging previews before
 * the client provisions their Supabase project).
 *
 * This lets the whole flow be evaluated end-to-end without credentials:
 * form → /api/leads → dashboard → status changes.
 *
 * ⚠️ Data lives in the server process memory: it resets on restart/redeploy
 *    and is NOT shared between serverless instances. Production always runs
 *    against live Supabase data (demo mode stays off).
 */

const DAY = 24 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;

function daysAgo(days: number, hours = 0): string {
  return new Date(Date.now() - days * DAY - hours * HOUR).toISOString();
}

function uuid(): string {
  // crypto.randomUUID is available in Node 18+/Edge; fallback for safety.
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

const SEED_LEADS: Lead[] = [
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

/**
 * Demo store — anchored on globalThis so all route bundles share ONE instance.
 *
 * Why globalThis? In development (and on serverless) Next.js compiles each
 * route into a separate bundle with its own copy of this module. A plain
 * module-scoped `let` would give every route its own private store, and a
 * lead submitted via /api/leads would be invisible to the dashboard. Pinning
 * the array on the global object makes the demo behave like a real shared
 * backend on a single server instance (preview deploys, `next start`).
 */
function getStore(): Lead[] {
  const g = globalThis as typeof globalThis & {
    __innomarksDemoStore?: Lead[];
  };
  if (!g.__innomarksDemoStore) {
    g.__innomarksDemoStore = SEED_LEADS.map((l) => ({ ...l }));
  }
  return g.__innomarksDemoStore;
}

/** Demo login credentials (documented in the login page + README). */
export const DEMO_CREDENTIALS = {
  email: "demo@innomarkstech.co.za",
  password: "demo-password",
} as const;

export function isDemoAuthEnabled(): boolean {
  return process.env.NEXT_PUBLIC_DEMO_MODE === "true";
}

/** Demo sign-in: accepts the documented demo credentials only. */
export function demoSignIn(email: string, password: string): boolean {
  return (
    email.trim().toLowerCase() === DEMO_CREDENTIALS.email &&
    password === DEMO_CREDENTIALS.password
  );
}

/** All demo leads, newest first. */
export function listDemoLeads(): Lead[] {
  return [...getStore()].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

/** Fetch a single demo lead by id. */
export function getDemoLead(id: string): Lead | undefined {
  return getStore().find((l) => l.id === id);
}

/**
 * Insert a new demo lead (from /api/leads when in demo mode).
 * Returns the created row (id + timestamps generated here).
 */
export function insertDemoLead(
  input: Omit<Lead, "id" | "status" | "created_at">
): Lead {
  const lead: Lead = {
    ...input,
    id: uuid(),
    status: "New",
    created_at: new Date().toISOString(),
  };
  getStore().unshift(lead);
  return lead;
}

/** Update a demo lead's status; returns the updated row or null. */
export function updateDemoLeadStatus(
  id: string,
  status: LeadStatus
): Lead | null {
  const lead = getStore().find((l) => l.id === id);
  if (!lead) return null;
  lead.status = status;
  return lead;
}

/** Demo-mode flag used by server components (demo requires no Supabase env). */
export function demoModeActive(): boolean {
  return (
    process.env.NEXT_PUBLIC_DEMO_MODE === "true" &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL
  );
}

/** Back-compat export for the constant previously imported by pages. */
export const DEMO_LEADS = SEED_LEADS;

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminHeader from "@/components/admin/AdminHeader";
import LeadsTable from "@/components/admin/LeadsTable";
import { DEMO_LEADS } from "@/lib/demo-data";
import type { Lead } from "@/types/lead";

/**
 * /admin/dashboard — lead overview.
 *
 * Server component: reads the session, fetches all leads (RLS allows SELECT
 * for authenticated users), and renders the sortable/filterable table.
 *
 * Demo mode: when NEXT_PUBLIC_DEMO_MODE=true AND Supabase env vars are
 * missing (e.g. this preview deploy before the client provisions Supabase),
 * the dashboard renders representative demo data instead. Production always
 * reads live data.
 */
export const dynamic = "force-dynamic";

const SUPABASE_CONFIGURED = () =>
  Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

const DEMO_MODE = () =>
  process.env.NEXT_PUBLIC_DEMO_MODE === "true" && !SUPABASE_CONFIGURED();

export default async function DashboardPage() {
  // ---- Session (defence in depth; middleware already guards the route) ----
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const demo = DEMO_MODE();
  if (!user && !demo) {
    // No session → back to login. (Middleware normally handles this.)
    redirect("/admin/login");
  }

  let leads: Lead[] = [];
  let loadError: string | null = null;

  if (demo) {
    leads = DEMO_LEADS;
  } else {
    // Fetch every lead, newest first. Volumes are small (MVP) — no pagination.
    const { data, error } = await supabase
      .from("leads")
      .select(
        "id, company_name, contact_name, email, scope_of_work, budget_range, timeline, source, source_detail, status, created_at"
      )
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[admin/dashboard] Failed to load leads:", error.message);
      loadError =
        "Couldn't load leads from the database. Check your Supabase configuration and try again.";
    } else {
      leads = (data ?? []) as Lead[];
    }
  }

  return (
    <div className="min-h-screen bg-navy-950">
      <AdminHeader
        userEmail={demo ? "demo@innomarkstech.co.za" : user?.email}
        title="Lead Portal"
        subtitle="Project Discovery submissions"
      />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page intro */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Leads dashboard
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              Every Project Discovery submission, in one place. Click a company
              to view full details and update its status.
            </p>
          </div>

          {/* Pipeline summary chips */}
          <div className="flex flex-wrap gap-2">
            {[
              { label: "Total", value: leads.length, tone: "text-white" },
              {
                label: "Open",
                value: leads.filter((l) => !["Won", "Lost"].includes(l.status))
                  .length,
                tone: "text-accent-300",
              },
              {
                label: "Won",
                value: leads.filter((l) => l.status === "Won").length,
                tone: "text-emerald-300",
              },
            ].map((chip) => (
              <div
                key={chip.label}
                className="rounded-xl border border-navy-600/60 bg-navy-800/40 px-4 py-2"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  {chip.label}
                </p>
                <p className={`mt-0.5 text-lg font-bold ${chip.tone}`}>
                  {chip.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Demo-mode notice */}
        {demo && (
          <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
            <strong className="font-semibold">Demo mode.</strong> Showing
            representative sample data — connect a Supabase project (see
            README) to manage live leads.
          </div>
        )}

        {/* Data state */}
        {loadError ? (
          <div className="card flex flex-col items-center px-6 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-red-500/40 bg-red-500/10 text-red-300">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4m0 4h.01" />
              </svg>
            </div>
            <h3 className="mt-4 text-base font-semibold text-white">
              Couldn&apos;t load leads
            </h3>
            <p className="mt-1 max-w-md text-sm leading-relaxed text-slate-400">
              {loadError}
            </p>
          </div>
        ) : (
          <LeadsTable leads={leads} />
        )}
      </main>
    </div>
  );
}

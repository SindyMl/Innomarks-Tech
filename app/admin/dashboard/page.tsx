import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminHeader from "@/components/admin/AdminHeader";
import AuthGuard from "@/components/admin/AuthGuard";
import LeadsTable from "@/components/admin/LeadsTable";
import { listDemoLeads, demoModeActive } from "@/lib/demo-data";
import type { Lead } from "@/types/lead";

/**
 * /admin/dashboard — lead overview.
 *
 * Server component: reads the session, fetches all leads (RLS allows SELECT
 * for authenticated users), and renders the sortable/filterable table.
 * AuthGuard (client) re-checks the session before revealing the shell.
 *
 * Demo mode: when NEXT_PUBLIC_DEMO_MODE=true AND Supabase env vars are
 * missing (e.g. this preview deploy before the client provisions Supabase),
 * the dashboard renders representative demo data instead. Production always
 * reads live data.
 */
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const demo = demoModeActive();

  // ---- Session (defence in depth; middleware already guards the route) ----
  // In demo mode the portal authenticates via the demo session cookie, so
  // there is no Supabase session to check (and no env vars to build a client).
  let userEmail: string | null = null;

  if (demo) {
    userEmail = "demo@innomarkstech.co.za";
  } else {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      // No session → back to login. (Middleware normally handles this.)
      redirect("/admin/login");
    }
    userEmail = user.email ?? null;
  }

  // ---- Fetch leads -----------------------------------------------------------
  let leads: Lead[] = [];
  let loadError: string | null = null;

  if (demo) {
    leads = listDemoLeads();
  } else {
    const supabase = await createClient();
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

  // ---- Pipeline summary ------------------------------------------------------
  const openCount = leads.filter((l) => !["Won", "Lost"].includes(l.status)).length;
  const wonCount = leads.filter((l) => l.status === "Won").length;

  return (
    <AuthGuard>
      <div className="min-h-screen bg-navy-950">
        <AdminHeader
          userEmail={userEmail}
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
                Every Project Discovery submission, in one place. Click a
                company to view full details and update its status.
              </p>
            </div>

            {/* Pipeline summary chips */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: "Total", value: leads.length, tone: "text-white" },
                { label: "Open", value: openCount, tone: "text-accent-300" },
                { label: "Won", value: wonCount, tone: "text-emerald-300" },
              ].map((chip) => (
                <div
                  key={chip.label}
                  className="flex items-baseline gap-2 rounded-lg border border-navy-600/60 bg-navy-800/50 px-3.5 py-2"
                >
                  <span className={`text-lg font-semibold ${chip.tone}`}>
                    {chip.value}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    {chip.label}
   </span>
                </div>
              ))}
            </div>
          </div>

          {/* Demo notice */}
          {demo && (
            <div className="mb-6 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
              <span className="font-semibold">Demo mode:</span> showing sample
              leads. Connect a Supabase project (see README) to view live
              Project Discovery submissions.
            </div>
          )}

          {loadError && (
            <div className="mb-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {loadError}
            </div>
          )}

          <LeadsTable leads={leads} />
        </main>
      </div>
    </AuthGuard>
  );
}

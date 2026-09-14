import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminHeader from "@/components/admin/AdminHeader";
import StatusBadge from "@/components/admin/StatusBadge";
import StatusControl from "@/components/admin/StatusControl";
import { normalizeStatus, type Lead } from "@/types/lead";
import { getDemoLead, demoModeActive } from "@/lib/demo-data";

/**
 * /admin/leads/[id] — full lead details (including Scope of Work) and the
 * status update control.
 *
 * Server component: loads the row, renders metadata + scope, and hands the
 * status dropdown to the interactive StatusControl client component, which
 * writes updates straight back to Supabase.
 *
 * Demo mode: when NEXT_PUBLIC_DEMO_MODE=true and Supabase isn't configured,
 * the detail page reads from the in-memory demo store instead.
 */
export const dynamic = "force-dynamic";

export default async function LeadDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const demo = demoModeActive();

  let lead: Lead | null = null;
  let userEmail: string | null = null;

  if (demo) {
    // No Supabase session exists in demo mode — the demo cookie (checked by
    // middleware + AuthGuard) authorises access.
    lead = getDemoLead(params.id) ?? null;
    userEmail = "demo@innomarkstech.co.za";
  } else {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) redirect("/admin/login");
    userEmail = user.email ?? null;

    const { data } = await supabase
      .from("leads")
      .select(
        "id, company_name, contact_name, email, scope_of_work, budget_range, timeline, source, source_detail, status, created_at"
      )
      .eq("id", params.id)
      .maybeSingle();

    if (data) {
      lead = { ...data, status: normalizeStatus(data.status) };
    }
  }

  if (!lead) notFound();

  const submitted = new Date(lead.created_at);
  const submittedLabel = submitted.toLocaleString("en-ZA", {
    dateStyle: "full",
    timeStyle: "short",
  });

  /** Compact metadata rows shared by the detail grid. */
  type MetaRow = {
    label: string;
    value: React.ReactNode;
    hint?: string;
  };

  const meta: MetaRow[] = [
    { label: "Contact", value: lead.contact_name },
    {
      label: "Email",
      value: (
        <a
          href={`mailto:${lead.email}`}
          className="text-accent-300 transition-colors hover:text-accent-200"
        >
          {lead.email}
        </a>
      ),
    },
    {
      label: "Phone",
      value: (
        <a href="tel:+27685986184" className="text-slate-300 hover:text-accent-300">
          068 598 6184 (office)
        </a>
      ),
      hint: "Office line — ask for the consulting team",
    },
    { label: "Budget range", value: lead.budget_range },
    { label: "Timeline", value: lead.timeline },
    {
      label: "Source",
      value: `${lead.source}${lead.source_detail ? ` — ${lead.source_detail}` : ""}`,
    },
    { label: "Date submitted", value: submittedLabel },
  ];

  return (
    <div className="min-h-screen bg-navy-950">
      <AdminHeader
        userEmail={userEmail}
        title={`${lead.company_name} — Lead`}
        subtitle="Lead detail"
      />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Back nav */}
        <Link
          href="/admin/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-accent-300"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5m6-6-6 6 6 6" />
          </svg>
          Back to dashboard
        </Link>

        {demo && (
          <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
            <strong className="font-semibold">Demo mode.</strong> Sample lead —
            connect Supabase to manage live submissions.
          </div>
        )}

        {/* ---- Title card ---- */}
        <div className="card mt-6 p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight text-white">
                  {lead.company_name}
                </h1>
                <StatusBadge status={lead.status} />
              </div>
              <p className="mt-2 text-sm text-slate-400">
                Lead reference{" "}
                <span className="font-mono text-xs text-slate-500">
                  {lead.id.slice(0, 8)}
                </span>{" "}
                · submitted {submittedLabel}
              </p>
            </div>

            {/* Quick actions */}
            <div className="flex shrink-0 flex-wrap gap-2">
              <a href={`mailto:${lead.email}?subject=Innomarks Tech — your Project Discovery request`} className="btn-secondary !px-4 !py-2 text-xs">
                Reply by email
              </a>
            </div>
          </div>

          {/* Status control (client component — updates Supabase) */}
          <div className="mt-8 border-t border-navy-600/60 pt-6">
            <StatusControl leadId={lead.id} currentStatus={lead.status} />
          </div>
        </div>

        {/* ---- Details grid ---- */}
        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          {/* Metadata */}
          <div className="card h-fit p-6 lg:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Lead details
            </h2>
            <dl className="mt-5 space-y-4">
              {meta.map((row) => (
                <div key={row.label}>
                  <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-sm text-slate-200">
                    {row.value}
                    {row.hint && (
                      <span className="mt-0.5 block text-xs text-slate-500">
                        {row.hint}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Scope of work */}
          <div className="card p-6 lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Scope of work
            </h2>
            <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">
              {lead.scope_of_work}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

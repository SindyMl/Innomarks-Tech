"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import StatusBadge from "@/components/admin/StatusBadge";
import { LEAD_STATUSES, type Lead, type LeadStatus } from "@/types/lead";

/**
 * LeadsTable — the admin dashboard's core view.
 *
 * Features:
 *  - sortable by date submitted (newest/oldest toggle)
 *  - filter by status (including an "All" option + per-status counts)
 *  - loading skeleton while fetching
 *  - empty state when no leads match
 *  - responsive: table on desktop, stacked cards on mobile
 *  - every row links to /admin/leads/[id] for full details
 */

type DateSort = "newest" | "oldest";

/** "17 Sep 2026, 14:05" — compact, sortable-friendly display. */
function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("en-ZA", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export default function LeadsTable({ leads }: { leads: Lead[] }) {
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "All">("All");
  const [sort, setSort] = useState<DateSort>("newest");

  /** Counts per status — shown as small numbers in the filter dropdown. */
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const lead of leads) {
      map.set(lead.status, (map.get(lead.status) ?? 0) + 1);
    }
    return map;
  }, [leads]);

  /** Apply filter + sort (pure client-side — MVP volumes are small). */
  const visible = useMemo(() => {
    const filtered =
      statusFilter === "All"
        ? [...leads]
        : leads.filter((l) => l.status === statusFilter);

    filtered.sort((a, b) => {
      const diff =
        new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      return sort === "newest" ? -diff : diff;
    });

    return filtered;
  }, [leads, statusFilter, sort]);

  return (
    <div className="card overflow-hidden">
      {/* ---- Toolbar ---- */}
      <div className="flex flex-col gap-3 border-b border-navy-600/60 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-400">
          <span className="font-semibold text-white">{visible.length}</span>{" "}
          {visible.length === 1 ? "lead" : "leads"}
          {statusFilter !== "All" && (
            <span className="text-slate-500"> · {statusFilter}</span>
          )}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {/* Status filter */}
          <label className="sr-only" htmlFor="status-filter">
            Filter by status
          </label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as LeadStatus | "All")}
            className="input !w-auto !py-2 text-xs"
          >
            <option value="All">All statuses ({leads.length})</option>
            {LEAD_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status} ({counts.get(status) ?? 0})
              </option>
            ))}
          </select>

          {/* Date sort toggle */}
          <button
            type="button"
            onClick={() => setSort((s) => (s === "newest" ? "oldest" : "newest"))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-navy-500/70 bg-navy-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-accent-500/60 hover:text-white"
            aria-label={`Sort by date submitted — currently ${sort === "newest" ? "newest first" : "oldest first"}`}
          >
            <svg
              className={`h-3.5 w-3.5 transition-transform ${sort === "oldest" ? "rotate-180" : ""}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14m-6-6 6 6 6-6" />
            </svg>
            {sort === "newest" ? "Newest first" : "Oldest first"}
          </button>
        </div>
      </div>

      {/* ---- Empty state ---- */}
      {visible.length === 0 ? (
        <div className="flex flex-col items-center px-6 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-navy-500/70 bg-navy-800/50 text-slate-500">
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 7h18M3 12h12M3 17h7" />
            </svg>
          </div>
          <h3 className="mt-4 text-base font-semibold text-white">
            {leads.length === 0
              ? "No leads yet"
              : "No leads match this filter"}
          </h3>
          <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-500">
            {leads.length === 0
              ? "New Project Discovery submissions from the website will appear here."
              : "Try a different status, or clear the filter to see all leads."}
          </p>
          {leads.length > 0 && statusFilter !== "All" && (
            <button
              type="button"
              onClick={() => setStatusFilter("All")}
              className="btn-secondary mt-6 !py-2 text-xs"
            >
              Clear filter
            </button>
          )}
        </div>
      ) : (
        <>
          {/* ---- Desktop table ---- */}
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-navy-600/60 text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3 font-medium">Company</th>
                  <th className="px-4 py-3 font-medium">Contact</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Budget</th>
                  <th className="px-4 py-3 font-medium">Timeline</th>
                  <th className="px-4 py-3 font-medium">Source</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">
                    <span className="inline-flex items-center gap-1">
                      Date Submitted
                      <svg
                        className={`h-3 w-3 text-accent-400 transition-transform ${sort === "oldest" ? "rotate-180" : ""}`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 5v14m-6-6 6 6 6-6" />
                      </svg>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visible.map((lead) => (
                  <tr key={lead.id} className="group border-b border-navy-600/40 transition-colors last:border-0 hover:bg-navy-800/40">
                    <td className="px-4 py-3.5">
                      <Link
                        href={`/admin/leads/${lead.id}`}
                        className="font-medium text-white transition-colors group-hover:text-accent-300"
                      >
                        {lead.company_name}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 text-slate-300">{lead.contact_name}</td>
                    <td className="px-4 py-3.5">
                      <a
                        href={`mailto:${lead.email}`}
                        className="text-slate-400 transition-colors hover:text-accent-300"
                      >
                        {lead.email}
                      </a>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap text-slate-300">
                      {lead.budget_range}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap text-slate-300">
                      {lead.timeline}
                    </td>
                    <td className="px-4 py-3.5 text-slate-400">
                      {lead.source}
                      {lead.source_detail && (
                        <span className="block text-xs text-slate-500">
                          {lead.source_detail}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={lead.status} />
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap text-slate-400">
                      {formatDate(lead.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ---- Mobile / tablet cards ---- */}
          <ul className="divide-y divide-navy-600/40 lg:hidden">
            {visible.map((lead) => (
              <li key={lead.id}>
                <Link
                  href={`/admin/leads/${lead.id}`}
                  className="block p-4 transition-colors hover:bg-navy-800/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-medium text-white">
                        {lead.company_name}
                      </p>
                      <p className="mt-0.5 truncate text-sm text-slate-400">
                        {lead.contact_name} · {lead.email}
                      </p>
                    </div>
                    <StatusBadge status={lead.status} className="shrink-0" />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span>{lead.budget_range}</span>
                    <span>{lead.timeline}</span>
                    <span>{lead.source}</span>
                    <span>{formatDate(lead.created_at)}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

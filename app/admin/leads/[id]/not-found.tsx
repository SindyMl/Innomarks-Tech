import Link from "next/link";

/**
 * Lead-detail 404 — shown when an id doesn't exist.
 */
export default function LeadNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-sm font-semibold text-accent-400">404</p>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-white">
        Lead not found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
        This lead doesn&apos;t exist — it may have been deleted or the link is
        incorrect.
      </p>
      <Link href="/admin/dashboard" className="btn-primary mt-8">
        Back to the dashboard
      </Link>
    </div>
  );
}

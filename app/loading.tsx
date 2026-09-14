/**
 * Route-level loading UI (App Router convention).
 * Shown while server components stream in — keeps the page from flashing blank.
 */
export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-navy-600 border-t-accent-400" />
        <p className="text-sm text-slate-500">Loading…</p>
      </div>
    </div>
  );
}

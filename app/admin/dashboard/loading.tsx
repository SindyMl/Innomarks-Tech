/**
 * Dashboard loading skeleton (streamed while the server component fetches).
 */
export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-navy-950">
      {/* Header skeleton */}
      <div className="h-16 animate-pulse border-b border-navy-600/60 bg-navy-900/60" />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex animate-pulse items-end justify-between">
          <div className="space-y-2.5">
            <div className="h-7 w-56 rounded-lg bg-navy-800" />
            <div className="h-4 w-80 rounded bg-navy-800" />
          </div>
          <div className="hidden gap-2 sm:flex">
            <div className="h-14 w-20 rounded-xl bg-navy-800" />
            <div className="h-14 w-20 rounded-xl bg-navy-800" />
            <div className="h-14 w-20 rounded-xl bg-navy-800" />
          </div>
        </div>

        {/* Table skeleton */}
        <div className="card overflow-hidden">
          <div className="h-14 animate-pulse border-b border-navy-600/60 bg-navy-800/40" />
          <div className="divide-y divide-navy-600/40">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="flex animate-pulse items-center gap-4 p-4"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <div className="h-4 w-40 rounded bg-navy-800" />
                <div className="h-4 w-24 rounded bg-navy-800" />
                <div className="hidden h-4 w-48 rounded bg-navy-800 md:block" />
                <div className="hidden h-4 w-20 rounded bg-navy-800 lg:block" />
                <div className="hidden h-4 w-24 rounded bg-navy-800 lg:block" />
                <div className="ml-auto h-6 w-24 rounded-full bg-navy-800" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

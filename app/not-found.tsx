import Link from "next/link";

/**
 * 404 — styled to match the site chrome.
 */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-navy-950 px-4 text-center">
      <p className="font-mono text-sm font-semibold text-accent-400">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn-primary">
          Back to the home page
        </Link>
        <Link href="/admin/login" className="btn-secondary">
          Team login
        </Link>
      </div>
    </div>
  );
}

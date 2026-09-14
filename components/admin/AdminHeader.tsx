"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Logo from "@/components/Logo";

/**
 * AdminHeader — portal chrome: logo, breadcrumb-ish title area, user email,
 * link back to the public site, and logout.
 */
export default function AdminHeader({
  userEmail,
  title,
  subtitle,
}: {
  userEmail?: string | null;
  title: string;
  subtitle?: string;
}) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  async function handleLogout() {
    setSigningOut(true);
    try {
      // Demo mode: drop the demo session cookie.
      if (
        process.env.NEXT_PUBLIC_DEMO_MODE === "true" &&
        !process.env.NEXT_PUBLIC_SUPABASE_URL
      ) {
        document.cookie =
          "innomarks_demo_session=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      } else {
        const supabase = createClient();
        await supabase.auth.signOut();
      }
      // Clear client cache and land on login.
      router.replace("/admin/login");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-navy-600/60 bg-navy-950/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <div className="hidden sm:block">
            <Logo size={32} href="/admin/dashboard" />
          </div>
          <div className="min-w-0 sm:hidden">
            <Logo size={28} href="/admin/dashboard" />
          </div>
          <div className="hidden min-w-0 border-l border-navy-600/60 pl-4 md:block">
            <p className="truncate text-sm font-semibold text-white">{title}</p>
            {subtitle && (
              <p className="truncate text-xs text-slate-500">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {userEmail && (
            <span
              className="hidden max-w-[16rem] items-center gap-2 truncate rounded-full border border-navy-500/70 bg-navy-800/50 px-3 py-1.5 text-xs text-slate-400 sm:inline-flex"
              title={userEmail}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span className="truncate">{userEmail}</span>
            </span>
          )}
          <a
            href="/"
            className="hidden rounded-lg border border-navy-500/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-accent-500/60 hover:text-white sm:inline-block"
          >
            View website
          </a>
          <button
            type="button"
            onClick={handleLogout}
            disabled={signingOut}
            className="inline-flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-300 transition-colors hover:border-red-500/50 hover:bg-red-500/20 disabled:opacity-60"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
            </svg>
            {signingOut ? "Signing out…" : "Log out"}
          </button>
        </div>
      </div>
    </header>
  );
}

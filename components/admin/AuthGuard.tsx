"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

/**
 * AuthGuard — client-side session gate for the admin portal.
 *
 * Middleware already blocks unauthenticated access at the network edge; this
 * component is a second line of defence for the client-rendered shell (e.g.
 * after a session expires mid-view, or if middleware is bypassed in dev).
 *
 * Shows a loading skeleton while the session check runs, and redirects to
 * /admin/login when no valid session exists.
 */
export default function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<"checking" | "allowed">("checking");

  useEffect(() => {
    let active = true;

    async function check() {
      // Demo mode (no Supabase configured): a demo session cookie stands in
      // for a real auth session so the portal can be previewed.
      const demoMode =
        process.env.NEXT_PUBLIC_DEMO_MODE === "true" &&
        !process.env.NEXT_PUBLIC_SUPABASE_URL;

      if (demoMode) {
        const demoSession = document.cookie
          .split("; ")
          .some((c) => c.startsWith("innomarks_demo_session="));
        if (demoSession) {
          setState("allowed");
          return;
        }
        router.replace("/admin/login");
        return;
      }

      const supabase = createClient();
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!active) return;

      if (session) {
        setState("allowed");
      } else {
        // Session gone → bounce to login.
        router.replace("/admin/login");
      }
    }

    check();
    return () => {
      active = false;
    };
  }, [router]);

  if (state === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-950">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-navy-600 border-t-accent-400" />
          <p className="text-sm text-slate-500">Checking your session…</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

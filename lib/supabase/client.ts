"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Browser-side Supabase client (anon key).
 *
 * Used by client components (login form, admin dashboard) where the anon key
 * is safe to expose — Row Level Security on the `leads` table guarantees that
 * anon users can only INSERT leads, while authenticated admins can
 * SELECT/UPDATE them.
 *
 * Exported as a function (rather than a singleton) so Next.js never caches a
 * client across requests/users on the server. On the browser it is memoized
 * per page load.
 */
export function createClient(): SupabaseClient {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

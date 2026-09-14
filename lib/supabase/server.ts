import { cookies } from "next/headers";
import {
  createServerClient,
  type CookieMethodsServer,
} from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-side Supabase client bound to the current request's cookies.
 *
 * Used in Server Components and Route Handlers (e.g. `/api/leads`) to read the
 * user's auth session and to run queries under RLS.
 *
 * NOTE: never expose SUPABASE_SERVICE_ROLE_KEY through this helper. The service
 * role key bypasses RLS and must only be used in trusted server code paths
 * (currently none — RLS policies cover this project's needs).
 */
export async function createClient(): Promise<SupabaseClient> {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: Parameters<NonNullable<CookieMethodsServer["setAll"]>>[0]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            /**
             * Called from a Server Component — safe to ignore. Next.js will
             * surface an error if middleware failed to refresh the session,
             * and this helper is never the place to write cookies from RSCs.
             */
          }
        },
      },
    }
  );
}

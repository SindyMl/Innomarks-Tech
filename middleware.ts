import {
  createServerClient,
  type CookieMethodsServer,
} from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Middleware: session refresh + route protection for the admin portal.
 *
 * Responsibilities:
 *  1. When Supabase is configured, refresh the auth session on every matched
 *     request (the recommended pattern from Supabase for the App Router) and
 *     forward the refreshed auth cookies to the response.
 *  2. Protect `/admin/*`: unauthenticated visitors are redirected to
 *     `/admin/login` (with a `next` param so login can send them back), and
 *     signed-in users on `/admin/login` are bounced to the dashboard.
 *
 * DEMO MODE (preview environments): when NEXT_PUBLIC_DEMO_MODE=true and no
 * Supabase project is configured, the portal authenticates against a
 * documented demo account backed by the `innomarks_demo_session` cookie
 * instead of Supabase Auth. Production always runs real Supabase Auth —
 * simply setting the Supabase env vars disables the demo path entirely.
 */

/** Cookie set by the demo login page (see app/admin/login/page.tsx). */
const DEMO_SESSION_COOKIE = "innomarks_demo_session";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoginPage = pathname === "/admin/login";
  const isAdminArea = pathname.startsWith("/admin");

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

  const demoMode =
    process.env.NEXT_PUBLIC_DEMO_MODE === "true" && !supabaseConfigured;

  const hasDemoSession =
    request.cookies.get(DEMO_SESSION_COOKIE)?.value === "1";

  let response = NextResponse.next({ request });
  /** Signed in via Supabase Auth (production) — null until proven otherwise. */
  let user = null;

  // ---- Supabase session refresh (only when configured) ----------------------
  // In demo/bare-local mode there are no Supabase credentials, so creating the
  // client would throw — guard it and fall through to the demo cookie check.
  if (supabaseConfigured) {
    const supabase = createServerClient(supabaseUrl!, supabaseAnonKey!, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(
          cookiesToSet: Parameters<
            NonNullable<CookieMethodsServer["setAll"]>
          >[0]
        ) {
          // Forward refreshed session cookies onto the request...
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          // ...and mirror them onto the response.
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    });

    // IMPORTANT: do not run code between createServerClient and supabase.auth.getUser()
    const {
      data: { user: supabaseUser },
    } = await supabase.auth.getUser();
    user = supabaseUser;
  }

  const signedIn = Boolean(user) || (demoMode && hasDemoSession);

  // ---- Route protection ------------------------------------------------------
  if (isAdminArea && !isLoginPage && !signedIn) {
    // Not signed in → send to login, remembering where they were headed.
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (isLoginPage && signedIn) {
    // Already signed in → no point showing the login screen.
    const url = request.nextUrl.clone();
    url.pathname = "/admin/dashboard";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  /**
   * Run on every admin route (for protection) plus static assets and the
   * /api/leads route (so the anon session/cookies stay fresh for inserts).
   * Next internals (_next) are excluded.
   */
  matcher: [
    "/admin/:path*",
    "/api/leads/:path*",
    "/((?!_next/static|_next/image|favicon.ico|logo.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};

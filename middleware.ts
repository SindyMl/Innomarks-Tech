import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Middleware: session refresh + route protection for the admin portal.
 *
 * Responsibilities:
 *  1. Refresh the Supabase auth session on every matched request (the
 *     recommended pattern from Supabase for the App Router) and forward the
 *     refreshed auth cookies to the response.
 *  2. Protect `/admin/*`: unauthenticated visitors are redirected to
 *     `/admin/login` (with a `next` param so login can send them back),
 *     and logged-in users on `/admin/login` are bounced to the dashboard.
 *
 * Excludes `/admin/login` itself, static assets, and API routes.
 */
export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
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
    }
  );

  // IMPORTANT: do not run code between createServerClient and supabase.auth.getUser()
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const isLoginPage = pathname === "/admin/login";
  const isAdminArea = pathname.startsWith("/admin");

  if (isAdminArea && !user && !isLoginPage) {
    // Not signed in → send to login, remembering where they were headed.
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (isLoginPage && user) {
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

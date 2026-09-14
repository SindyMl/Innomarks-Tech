"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Logo from "@/components/Logo";

/**
 * /admin/login — email + password sign-in (Supabase Auth).
 *
 * Why email/password? It's the simplest flow to implement cleanly and demo.
 *
 * MAGIC LINK ALTERNATIVE (drop-in): Supabase Auth supports passwordless email
 * links out of the box. To switch, replace the `signInWithPassword` call with:
 *
 *   await supabase.auth.signInWithOtp({
 *     email,
 *     options: {
 *       emailRedirectTo: `${window.location.origin}/admin/dashboard`,
 *     },
 *   });
 *
 * …and show a "check your inbox" confirmation instead of an error state.
 * Also enable "Email" → "Confirm email" magic links in the Supabase dashboard
 * (Authentication → Providers → Email) and add the redirect URL under
 * Authentication → URL Configuration.
 */

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  /** Where to send the user after a successful login (middleware sets `next`). */
  const nextPath = searchParams.get("next") ?? "/admin/dashboard";

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    // Light client-side checks; Supabase does the real verification.
    if (!email.trim() || !password) {
      setError("Enter your email address and password.");
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        // Map Supabase's message to something friendlier.
        setError(
          authError.message === "Invalid login credentials"
            ? "Invalid email or password. Please try again."
            : authError.message
        );
        return;
      }

      // Session cookie set — middleware will now allow /admin/* access.
      // Full refresh so server components pick up the new auth cookies.
      router.replace(nextPath.startsWith("/admin") ? nextPath : "/admin/dashboard");
      router.refresh();
    } catch {
      setError("Sign-in failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 py-12">
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-hero-grid bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black_30%,transparent_75%)]" />
        <div className="absolute left-1/2 top-1/4 h-96 w-[36rem] -translate-x-1/2 rounded-full bg-accent-600/15 blur-[130px]" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo size={44} href="/" />
          <h1 className="mt-8 text-2xl font-bold tracking-tight text-white">
            Internal Lead Portal
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Authorised team members only.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="card p-8">
          {/* Email */}
          <div>
            <label htmlFor="email" className="label">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className={`input ${error ? "input-error" : ""}`}
              placeholder="you@innomarkstech.co.za"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitting}
            />
          </div>

          {/* Password */}
          <div className="mt-5">
            <label htmlFor="password" className="label">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className={`input ${error ? "input-error" : ""}`}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting}
            />
          </div>

          {/* Error banner */}
          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-3 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300"
            >
              <svg
                className="mt-0.5 h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4m0 4h.01" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary mt-7 w-full"
          >
            {submitting ? (
              <>
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4z" />
                </svg>
                Signing in…
              </>
            ) : (
              "Sign in"
            )}
          </button>

          <p className="mt-6 text-center text-xs leading-relaxed text-slate-500">
            Access is managed through Supabase Auth. To add a team member,
            create a user in the Supabase dashboard (Authentication → Users).
          </p>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          <a href="/" className="transition-colors hover:text-accent-300">
            ← Back to the website
          </a>
        </p>
      </div>
    </div>
  );
}

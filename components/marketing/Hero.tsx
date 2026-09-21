import Link from "next/link";

/**
 * Hero — first impression of the marketing site.
 *
 * Deep navy backdrop with a faint "developer grid", layered cyan radial glows
 * and a subtle gradient horizon line, echoing the Vercel/Linear aesthetic.
 * Server component — static content, no interactivity needed.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* ---- Backdrop: grid + glows + horizon ---- */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-hero-grid bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_35%,black_35%,transparent_75%)]" />
        <div className="absolute left-1/2 top-[-20%] h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-accent-600/20 blur-[140px]" />
        <div className="absolute right-[-12%] top-[22%] h-80 w-80 rounded-full bg-accent-400/10 blur-[110px]" />
        <div className="absolute left-[-10%] top-[38%] h-72 w-72 rounded-full bg-blue-500/10 blur-[110px]" />
        {/* Horizon line fading out to the edges */}
        <div className="absolute inset-x-0 top-[72%] h-px bg-gradient-to-r from-transparent via-accent-500/40 to-transparent" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-24 pt-36 text-center sm:px-6 sm:pt-40 lg:px-8 lg:pb-32 lg:pt-44">
        {/* Availability pill */}
        <div className="mb-8 inline-flex animate-fade-up items-center gap-2 rounded-full border border-navy-500/60 bg-navy-800/50 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
          </span>
          Marketing &amp; growth services — Midrand, South Africa
        </div>

        {/* Headline */}
        <h1 className="max-w-4xl animate-fade-up text-4xl font-bold leading-[1.1] tracking-tight text-white [animation-delay:80ms] sm:text-5xl lg:text-6xl">
          Marketing that grows your brand and{" "}
          <span className="text-gradient">your bottom line</span>
        </h1>

        <p className="mt-6 max-w-2xl animate-fade-up text-base leading-relaxed text-slate-400 [animation-delay:160ms] sm:text-lg">
          Innomarks Tech (Pty) Ltd helps businesses grow their visibility,
          acquire more customers, and build brands people remember — from
          strategy and content to SEO, performance marketing, automation, and
          reporting that proves the impact.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex animate-fade-up flex-col items-center gap-4 [animation-delay:240ms] sm:flex-row">
          <Link href="/#contact" className="btn-primary px-8 py-3.5 text-base">
            Request a Consultation
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <a href="#services" className="btn-secondary px-8 py-3.5 text-base">
            Explore our services
          </a>
        </div>

        {/* Trust strip — three value pillars */}
        <dl className="mt-16 grid w-full max-w-3xl animate-fade-up grid-cols-1 gap-4 [animation-delay:320ms] sm:grid-cols-3">
          {[
            {
              term: "Visibility",
              desc: "Get found by the customers who are already searching",
            },
            {
              term: "Growth",
              desc: "Turn attention into qualified leads and revenue",
            },
            {
              term: "Impact",
              desc: "Measure what works and double down with confidence",
            },
          ].map(({ term, desc }) => (
            <div
              key={term}
              className="rounded-xl border border-navy-600/50 bg-navy-800/40 px-5 py-4 backdrop-blur-sm"
            >
              <dt className="text-sm font-semibold text-white">{term}</dt>
              <dd className="mt-1 text-sm leading-snug text-slate-400">
                {desc}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

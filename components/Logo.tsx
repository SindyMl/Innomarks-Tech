"use client";

/**
 * Innomarks Tech logo — circular "iT" mark with the brand's blue→green
 * gradient, plus the wordmark lockup.
 *
 * Rendered as an inline SVG component (scales crisply, no asset request,
 * tintable via props). `size` controls the mark; the wordmark scales with it.
 *
 * Props:
 *  - size:   pixel size of the circular mark (default 36)
 *  - dark:   when true, renders "TECH" (and optional subtitle) in near-white
 *            for the dark marketing chrome; false renders slate for light use.
 *  - href:   wrap the lockup in a link (defaults to "/").
 */

interface LogoProps {
  size?: number;
  dark?: boolean;
  href?: string;
}

export default function Logo({ size = 36, dark = true, href = "/" }: LogoProps) {
  // Typography inside the mark scales with the circle size.
  const markText = Math.round(size * 0.52);

  const lockup = (
    <span className="inline-flex items-center gap-2.5 group">
      {/* ---------- Circular "iT" gradient mark ---------- */}
      <span
        className="relative inline-flex items-center justify-center rounded-full bg-accent-gradient shadow-glow
                   transition-transform duration-300 group-hover:scale-105"
        style={{ width: size, height: size }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="absolute inset-0"
        >
          {/* Subtle inner ring + gradient shine for a premium finish */}
          <circle cx="32" cy="32" r="30" stroke="url(#innomarks-ring)" strokeWidth="2" />
          <path
            d="M14 24 Q32 18 50 24"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          <defs>
            <linearGradient id="innomarks-ring" x1="0" y1="0" x2="64" y2="64">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="60%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>
        </svg>
        <span
          className="relative font-semibold tracking-tight text-white select-none"
          style={{ fontSize: markText, lineHeight: 1 }}
        >
          iT
        </span>
      </span>

      {/* ---------- Wordmark ---------- */}
      <span className="flex flex-col leading-none">
        <span
          className={`font-semibold tracking-tight ${
            dark ? "text-white" : "text-slate-900"
          }`}
          style={{ fontSize: Math.max(15, size * 0.5) }}
        >
          Innomarks<span className={dark ? "text-accent-400" : "text-accent-600"}> Tech</span>
        </span>
        <span
          className={`mt-1 font-medium uppercase tracking-[0.22em] ${
            dark ? "text-slate-400" : "text-slate-500"
          }`}
          style={{ fontSize: Math.max(8, size * 0.2) }}
        >
          Consulting
        </span>
      </span>
    </span>
  );

  return href ? (
    <a href={href} aria-label="Innomarks Tech home" className="inline-flex">
      {lockup}
      </a>
  ) : (
    lockup
  );
}

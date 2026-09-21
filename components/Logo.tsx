"use client";

/**
 * Innomarks Tech logo — the official circular "iT" mark (blue→green) plus the
 * wordmark lockup.
 *
 * The mark is served as a transparent PNG (`/logo.png`) so it sits cleanly on
 * the dark navy chrome. `size` controls the mark; the wordmark scales with it.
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
  const lockup = (
    <span className="inline-flex items-center gap-2.5 group">
      {/* ---------- Official circular "iT" mark ---------- */}
      <span
        className="relative inline-flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
        style={{ width: size, height: size }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.png"
          alt="Innomarks Tech"
          width={size}
          height={size}
          className="h-full w-full object-contain"
          draggable={false}
        />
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
          Marketing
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

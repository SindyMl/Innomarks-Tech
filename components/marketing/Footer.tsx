import Logo from "@/components/Logo";

/**
 * Site footer — contact details, quick links, services overview and
 * placeholder social links. Server component.
 */
const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/innomarks-tech",
    icon: (
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3-.02-3-1.83-3-1.83 0-2.1 1.43-2.1 2.9V21h-4V9Z" />
    ),
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/innomarkstech",
    icon: (
      <path d="M18.9 2H22l-6.8 7.8L23 22h-6.3l-4.9-6.4L6 22H3l7.3-8.3L2.5 2h6.4l4.4 5.9L18.9 2Zm-1.1 18h1.7L7.1 3.9H5.3L17.8 20Z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/innomarkstech",
    icon: (
      <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.28.07 1.68.07 4.9s0 3.6-.07 4.9c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.28.06-1.68.07-4.9.07s-3.6 0-4.9-.07c-1.17-.05-1.8-.25-2.23-.41a3.8 3.8 0 0 1-1.38-.9 3.8 3.8 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.4 2.2 8.8 2.2 12 2.2Zm0 3.05A6.75 6.75 0 1 0 18.75 12 6.75 6.75 0 0 0 12 5.25Zm0 11.13A4.38 4.38 0 1 1 16.38 12 4.38 4.38 0 0 1 12 16.38Zm7-11.4a1.58 1.58 0 1 0 1.58 1.58A1.58 1.58 0 0 0 19 4.98Z" />
    ),
  },
] as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-navy-600/60 bg-navy-900/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* ---- Brand block ---- */}
          <div className="md:col-span-5">
            <Logo size={40} href="/#top" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Technology and business consulting that helps you improve
              efficiency, adopt innovative technologies, and make informed
              decisions.
            </p>
            {/* Placeholder socials — swap URLs when official pages go live */}
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Innomarks Tech on ${social.label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-navy-500/70 bg-navy-800/40 text-slate-400 transition-all duration-200 hover:border-accent-500/60 hover:text-accent-300"
                >
                  <svg
                    className="h-4.5 w-4.5"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* ---- Quick links ---- */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[
                { href: "/#about", label: "About" },
                { href: "/#services", label: "Services" },
                { href: "/#team", label: "Team" },
                { href: "/#contact", label: "Project Discovery" },
                { href: "/admin/login", label: "Team Login" },
              ].map((link) => (
                <li key={link.href + link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-accent-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ---- Services ---- */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[
                "Technology Consulting",
                "Digital Transformation",
                "AI & Business Automation",
                "Data Analytics & Business Intelligence",
                "Software Development",
                "IT Governance & Cybersecurity",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="/#services"
                    className="text-sm text-slate-400 transition-colors hover:text-accent-300"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---- Contact strip ---- */}
        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-navy-600/60 bg-navy-800/40 p-6 sm:flex-row sm:items-center sm:justify-between">
          <address className="flex flex-col gap-2 not-italic text-sm text-slate-400 sm:flex-row sm:items-center sm:gap-6">
            <span className="inline-flex items-center gap-2">
              <svg
                className="h-4 w-4 text-accent-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Whitby Manor Office Estate, 167 14th Road, Noordwyk, Midrand
            </span>
            <a
              href="tel:+27685986184"
              className="inline-flex items-center gap-2 transition-colors hover:text-accent-300"
            >
              <svg
                className="h-4 w-4 text-accent-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
              </svg>
              068 598 6184
            </a>
            <a
              href="mailto:info@innomarkstech.co.za"
              className="inline-flex items-center gap-2 transition-colors hover:text-accent-300"
            >
              <svg
                className="h-4 w-4 text-accent-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              info@innomarkstech.co.za
            </a>
          </address>
          <a href="/#contact" className="btn-secondary shrink-0 !py-2.5">
            Start a project
          </a>
        </div>

        {/* ---- Legal ---- */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-navy-600/60 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} Innomarks Tech (Pty) Ltd. All rights reserved.
          </p>
          <p>Built with care in Midrand, South Africa 🇿🇦</p>
        </div>
      </div>
    </footer>
  );
}

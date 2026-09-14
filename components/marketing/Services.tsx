/**
 * Services section — one crisp card per service offering.
 * Hover states lift the card and intensify the accent border/glow.
 * Server component (static content).
 */
const SERVICES = [
  {
    title: "Technology Consulting",
    description:
      "Independent, practical advice on technology choices, architecture, and roadmaps — aligned to your business goals and budget, not vendor hype.",
    icon: (
      /* compass */
      <path d="M12 3 9.7 9.7 3 12l6.7 2.3L12 21l2.3-6.7L21 12l-6.7-2.3L12 3Z" />
    ),
  },
  {
    title: "Digital Transformation",
    description:
      "Modernise legacy systems, move to the cloud, and digitise paper processes — sequenced into achievable phases that deliver value early.",
    icon: (
      /* refresh / cycle */
      <path d="M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6" />
    ),
  },
  {
    title: "AI & Business Automation",
    description:
      "Identify high-impact use cases for AI and automation, then build them into your workflows — from document processing to intelligent assistants.",
    icon: (
      /* sparkles / bot */
      <path d="M12 8v8m-4-4h8M8.5 5.5 12 2l3.5 3.5M8.5 18.5 12 22l3.5-3.5M5.5 8.5 2 12l3.5 3.5M18.5 8.5 22 12l-3.5 3.5" />
    ),
  },
  {
    title: "Data Analytics & Business Intelligence",
    description:
      "Consolidate scattered data, model it properly, and surface it through dashboards and reports your team will actually use to decide.",
    icon: (
      /* bar chart in frame */
      <path d="M4 20V10m5 10V4m5 16v-7m5 7V8M3 21h18M7 21v-4m5 4v-4m5 4v-4" />
    ),
  },
  {
    title: "Software Development",
    description:
      "Custom web applications, portals, and integrations — cleanly designed, well-tested, and built to be maintainable long after launch.",
    icon: (
      /* code brackets */
      <path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16" />
    ),
  },
  {
    title: "IT Governance & Cybersecurity",
    description:
      "Strengthen your security posture and governance frameworks — policies, risk assessments, access control, and compliance readiness.",
    icon: (
      /* shield */
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6L12 3Zm-2.8 9.2 2 2 3.6-3.9" />
    ),
  },
] as const;

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-28">
      {/* Section backdrop glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-navy-700/25 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="eyebrow">What we do</span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Services built around your outcomes
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Six practice areas, one goal: a more efficient, more capable
            business. Engage us for a single workstream or as your long-term
            technology partner.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="card group relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/50 hover:shadow-glow"
            >
              {/* Hover glow wash */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent-500/[0.07] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-500/25 bg-accent-500/10 text-accent-400 transition-colors duration-300 group-hover:border-accent-400/50 group-hover:text-accent-300">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {service.icon}
                  </svg>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-400 transition-colors hover:text-accent-300"
                >
                  Discuss this service
                  <svg
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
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
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * About / value proposition section.
 *
 * Short summary of who Innomarks Tech is, paired with three value pillars and
 * a side "at a glance" panel. Server component.
 */
const PILLARS = [
  {
    title: "Improve efficiency",
    body: "We map how your business actually works, find the friction, and re-engineer processes — so teams spend time on work that matters.",
    icon: (
      /* gauge */
      <path d="M12 21a9 9 0 1 1 9-9m-9 0 4.5-4.5M4.6 17.4A9 9 0 0 1 3 12a9 9 0 0 1 9-9 9 9 0 0 1 9 9 9 9 0 0 1-1.6 5.4" />
    ),
  },
  {
    title: "Adopt innovative technology",
    body: "From cloud and automation to applied AI, we help you choose and implement technology that fits your reality — not the other way around.",
    icon: (
      /* spark / cpu */
      <path d="M12 3v3m0 12v3m9-9h-3M6 12H3m13.5-6.5L15 8M9 16l-2.5 2.5M15 16l2.5 2.5M6.5 5.5L9 8m-1 4a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z" />
    ),
  },
  {
    title: "Make informed decisions",
    body: "Good decisions come from good information. We build dashboards, reports and models that turn scattered data into clear direction.",
    icon: (
      /* chart */
      <path d="M4 20V10m5 10V4m5 16v-7m5 7V8M2 20h20" />
    ),
  },
] as const;

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* ---- Left: narrative ---- */}
          <div className="lg:col-span-7">
            <span className="eyebrow">About Innomarks Tech</span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              A consulting division built for practical transformation
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-400 sm:text-lg">
              Innomarks Tech (Pty) Ltd is a technology and business consulting
              division helping businesses improve efficiency, adopt innovative
              technologies, and make informed decisions. We combine business
              acumen with hands-on engineering — so strategy doesn&apos;t stall
              at the PowerPoint stage.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Whether you&apos;re automating a manual process, modernising
              legacy systems, unlocking insights from your data, or
              strengthening your governance and security posture, we meet you
              where you are and move at the pace your business can absorb.
            </p>

            {/* Value pillars */}
            <div className="mt-10 space-y-6">
              {PILLARS.map((pillar) => (
                <div key={pillar.title} className="flex gap-4">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent-500/25 bg-accent-500/10 text-accent-400">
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
                      {pillar.icon}
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ---- Right: "at a glance" panel ---- */}
          <div className="lg:col-span-5">
            <div className="card relative overflow-hidden p-8">
              {/* Soft glow accent */}
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-500/15 blur-3xl"
                aria-hidden="true"
              />
              <h3 className="text-lg font-semibold text-white">
                Working with us
              </h3>
              <ul className="mt-6 space-y-5">
                {[
                  {
                    step: "01",
                    title: "Discover",
                    text: "A structured discovery session to understand your goals, systems, and constraints.",
                  },
                  {
                    step: "02",
                    title: "Design",
                    text: "A pragmatic roadmap — scoped, sequenced, and priced against real business value.",
                  },
                  {
                    step: "03",
                    title: "Deliver",
                    text: "Hands-on implementation with regular checkpoints, knowledge transfer, and support.",
                  },
                ].map((item) => (
                  <li key={item.step} className="flex gap-4">
                    <span className="font-mono text-sm font-semibold text-accent-400">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-400">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-xl border border-navy-600/60 bg-navy-900/60 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Based in Midrand
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  Whitby Manor Office Estate, 167 14th Road, Noordwyk,
                  Midrand — serving clients across South Africa and beyond.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

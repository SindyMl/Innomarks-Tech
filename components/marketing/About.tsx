/**
 * About / value proposition section.
 *
 * Short summary of who Innomarks Tech is, paired with three value pillars and
 * a side "at a glance" panel. Server component.
 */
const PILLARS = [
  {
    title: "Grow your visibility",
    body: "We get your brand in front of the right people — through search, social, content, and paid media that earn attention instead of buying it blindly.",
    icon: (
      /* gauge */
      <path d="M12 21a9 9 0 1 1 9-9m-9 0 4.5-4.5M4.6 17.4A9 9 0 0 1 3 12a9 9 0 0 1 9-9 9 9 0 0 1 9 9 9 9 0 0 1-1.6 5.4" />
    ),
  },
  {
    title: "Acquire more customers",
    body: "From first click to closed deal, we build funnels and campaigns that turn interest into qualified leads — and leads into loyal customers.",
    icon: (
      /* spark / cpu */
      <path d="M12 3v3m0 12v3m9-9h-3M6 12H3m13.5-6.5L15 8M9 16l-2.5 2.5M15 16l2.5 2.5M6.5 5.5L9 8m-1 4a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z" />
    ),
  },
  {
    title: "Prove the impact",
    body: "Good marketing is measurable. We track every channel and report in plain English, so you always know what's driving growth and where to invest next.",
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
              A marketing partner built for measurable growth
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-400 sm:text-lg">
              Innomarks Tech (Pty) Ltd is a marketing and growth division
              helping businesses grow their visibility, acquire more customers,
              and build brands people remember. We combine creative thinking
              with performance discipline — so campaigns don&apos;t just look
              good, they deliver results you can see in the numbers.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Whether you&apos;re launching a brand, filling your pipeline,
              sharpening your SEO, or scaling paid campaigns, we meet you where
              you are and grow at the pace your business can sustain.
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
                    text: "A structured discovery session to understand your brand, audience, goals, and what success looks like.",
                  },
                  {
                    step: "02",
                    title: "Strategize",
                    text: "A channel-by-channel plan — scoped, sequenced, and prioritised against real growth potential.",
                  },
                  {
                    step: "03",
                    title: "Execute",
                    text: "Hands-on delivery with regular reporting, optimisation, and clear visibility on what's working.",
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

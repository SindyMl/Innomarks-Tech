/**
 * Team / founders section.
 *
 * NOTE: real team profiles weren't provided with the brief, so this section
 * uses clearly-marked placeholder content (generic professional bios and
 * initials-based avatars) — swap in real details and photos when available.
 * Server component.
 */
const TEAM = [
  {
    initials: "TM",
    name: "Team Member 01",
    role: "Managing Consultant",
    bio: "Technology strategist with hands-on delivery experience across the full consulting lifecycle — from discovery and roadmapping to implementation and handover. Placeholder bio — real profile to follow.",
  },
  {
    initials: "TM",
    name: "Team Member 02",
    role: "Lead Engineer",
    bio: "Full-stack engineer focused on clean architecture, maintainable software, and pragmatic integrations. Comfortable from database to deployment. Placeholder bio — real profile to follow.",
  },
  {
    initials: "TM",
    name: "Team Member 03",
    role: "Data & AI Specialist",
    bio: "Data specialist working across analytics, business intelligence, and applied automation — turning scattered data into decisions teams trust. Placeholder bio — real profile to follow.",
  },
  {
    initials: "TM",
    name: "Team Member 04",
    role: "Advisory Partner",
    bio: "Business advisor supporting clients on governance, risk, and cybersecurity posture — bridging the gap between compliance frameworks and day-to-day operations. Placeholder bio — real profile to follow.",
  },
] as const;

export default function Team() {
  return (
    <section id="team" className="relative py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="eyebrow">The team</span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            People who&apos;ve done the work
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            A compact, senior team — you work with the people who scope your
            project, not a rotating cast. Profiles below are placeholders
            pending the official team bios.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member, i) => (
            <article
              key={member.name}
              className="card group p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/40"
            >
              {/* Initials avatar — replaced by real photos later */}
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-accent-500/25 bg-accent-gradient text-xl font-bold text-navy-950 shadow-glow transition-transform duration-300 group-hover:scale-105">
                {member.initials}
                <span className="sr-only">Placeholder avatar</span>
              </div>
              <h3 className="mt-5 text-base font-semibold text-white">
                {member.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-accent-400">
                {member.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {member.bio}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

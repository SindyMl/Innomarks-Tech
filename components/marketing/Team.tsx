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
    role: "Marketing Strategist",
    bio: "Growth strategist with hands-on experience across the full marketing lifecycle — from audience research and positioning to channel planning and campaign delivery. Placeholder bio — real profile to follow.",
  },
  {
    initials: "TM",
    name: "Team Member 02",
    role: "Creative Director",
    bio: "Creative lead shaping brand identity, campaign concepts, and content that connects — turning strategy into work people actually remember. Placeholder bio — real profile to follow.",
  },
  {
    initials: "TM",
    name: "Team Member 03",
    role: "Performance Marketing Lead",
    bio: "Performance specialist working across SEO, paid media, and conversion optimisation — obsessing over return on ad spend and the numbers behind every campaign. Placeholder bio — real profile to follow.",
  },
  {
    initials: "TM",
    name: "Team Member 04",
    role: "Client Growth Partner",
    bio: "Client partner supporting brands on retention, automation, and long-term growth — bridging the gap between marketing activity and business outcomes. Placeholder bio — real profile to follow.",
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
            A compact, senior team — you work with the people who plan your
            campaigns, not a rotating cast. Profiles below are placeholders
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

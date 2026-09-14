import Navbar from "@/components/marketing/Navbar";
import Hero from "@/components/marketing/Hero";
import About from "@/components/marketing/About";
import Services from "@/components/marketing/Services";
import Team from "@/components/marketing/Team";
import LeadForm from "@/components/marketing/LeadForm";
import Footer from "@/components/marketing/Footer";

/**
 * Public marketing site — single-page layout:
 * Hero → About → Services → Team → Project Discovery (lead form) → Footer.
 *
 * Server component; only Navbar and LeadForm are interactive (client).
 */
export default function Home() {
  return (
    <div id="top" className="relative">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Team />

        {/* ---------- Project Discovery (lead capture) ---------- */}
        <section id="contact" className="relative py-24 lg:py-28">
          {/* Section backdrop */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute left-1/2 top-1/2 h-[30rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-600/10 blur-[150px]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow">Project Discovery</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Let&apos;s scope your next move
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                Tell us a little about your company and project. We&apos;ll
                review your submission and come back with a suggested approach
                — no obligation, no jargon.
              </p>
            </div>

            <div className="mx-auto mt-12 max-w-3xl">
              <LeadForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

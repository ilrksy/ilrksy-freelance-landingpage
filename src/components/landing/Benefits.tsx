import { CheckCircle2 } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "./Reveal";

const benefits = [
  {
    title: "Earn while you learn",
    description:
      "Turn spare hours between classes into real income — students average $480/month freelancing part-time.",
  },
  {
    title: "Graduate with a portfolio, not just a GPA",
    description:
      "Walk into interviews with completed, client-approved projects instead of a blank resume.",
  },
  {
    title: "Skip the 'no experience' trap",
    description:
      "Employers ask for experience you can't get without a job — ilrksy is how you get it before you need it.",
  },
  {
    title: "Discover what you're actually good at",
    description:
      "Try design, writing, code, or marketing gigs risk-free and find your niche before committing to a career path.",
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-fern">
            Why it matters
          </span>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-tight text-forest-dark">
            Freelancing isn&apos;t a side hustle.
            <span className="text-gradient"> It&apos;s your head start.</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg text-forest-dark/65">
            The job market rewards experience, not just credentials. ilrksy
            gives ambitious students a compounding advantage — one paid
            project at a time.
          </p>

          <div className="mt-10 flex items-center gap-6 rounded-3xl border border-forest/10 bg-white/60 p-6 backdrop-blur">
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-forest">
                3.4x
              </p>
              <p className="mt-1 text-xs text-forest-dark/60">
                more interview callbacks
              </p>
            </div>
            <div className="h-10 w-px bg-forest/10" />
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-forest">
                $9,200
              </p>
              <p className="mt-1 text-xs text-forest-dark/60">
                avg. earned before graduation
              </p>
            </div>
          </div>
        </Reveal>

        <StaggerGroup className="grid gap-5">
          {benefits.map((benefit) => (
            <StaggerItem key={benefit.title}>
              <div className="group flex items-start gap-4 rounded-2xl border border-forest/10 bg-white/70 p-6 transition-all duration-400 hover:-translate-x-1 hover:border-fern/30 hover:bg-white hover:shadow-[0_20px_40px_-25px_rgba(60,75,51,0.4)]">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-fern/15 text-fern transition-transform duration-300 group-hover:scale-110">
                  <CheckCircle2 className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-forest-dark">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-forest-dark/65">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

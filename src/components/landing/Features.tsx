import {
  BadgeCheck,
  GraduationCap,
  Handshake,
  LineChart,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "./Reveal";

const features = [
  {
    icon: Handshake,
    title: "Verified real gigs",
    description:
      "Every project is screened for legitimacy and budget before it ever reaches your feed — no unpaid 'exposure' work.",
    color: "bg-fern/15 text-fern",
  },
  {
    icon: GraduationCap,
    title: "Built around your timetable",
    description:
      "Filter gigs by hours-per-week, deadline, and semester load so freelancing fits around lectures, not the other way around.",
    color: "bg-sunflower/20 text-[#8a6a24]",
  },
  {
    icon: ShieldCheck,
    title: "Escrow-protected payments",
    description:
      "Clients fund the project upfront. You get paid the moment milestones are approved — guaranteed, every time.",
    color: "bg-stream/40 text-[#3c5a72]",
  },
  {
    icon: LineChart,
    title: "Skill-to-income matching",
    description:
      "Our matching engine learns your strengths from your first few projects and surfaces higher-paying gigs as you grow.",
    color: "bg-peachtree/25 text-[#a15c42]",
  },
  {
    icon: BadgeCheck,
    title: "Portfolio that builds itself",
    description:
      "Every completed gig auto-generates a case study and verified client review — a resume employers actually trust.",
    color: "bg-meadow/30 text-[#5c6a3a]",
  },
  {
    icon: Sparkles,
    title: "Mentor-reviewed proposals",
    description:
      "Get your pitch reviewed by senior freelancers before you send it, so you win more of the gigs you apply to.",
    color: "bg-forest/10 text-forest",
  },
];

export function Features() {
  return (
    <section id="features" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-fern">
            Why ilrksy
          </span>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-tight text-forest-dark">
            Everything you need to freelance with confidence
          </h2>
          <p className="mt-4 text-lg text-forest-dark/65">
            We stripped away the noise of generic freelance marketplaces and
            built something designed entirely for the university experience.
          </p>
        </Reveal>

        <StaggerGroup className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <div className="group h-full rounded-3xl border border-forest/10 bg-white/70 p-7 shadow-sm backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-fern/30 hover:shadow-[0_30px_60px_-25px_rgba(60,75,51,0.35)]">
                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 ${feature.color}`}
                >
                  <feature.icon className="h-6 w-6" strokeWidth={2} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-forest-dark">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-forest-dark/65">
                  {feature.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

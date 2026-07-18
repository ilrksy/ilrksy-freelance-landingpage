import { Star } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "./Reveal";

const testimonials = [
  {
    quote:
      "I landed my first paid design gig in week two. By graduation I had 14 projects in my portfolio and a job offer from a client I met on ilrksy.",
    name: "Amara Osei",
    role: "Graphic Design, University of Toronto",
    color: "bg-peachtree",
  },
  {
    quote:
      "The escrow system means I never had to chase a client for payment. It's the most respectful freelance platform I've used, student or not.",
    name: "Daniel Cho",
    role: "Computer Science, NUS",
    color: "bg-stream",
  },
  {
    quote:
      "I was skeptical about 'freelance for students' being a gimmick. It's not. I made more in one semester than my part-time campus job paid all year.",
    name: "Priya Nair",
    role: "Marketing, Monash University",
    color: "bg-sunflower",
  },
  {
    quote:
      "The mentor proposal reviews doubled my win rate. Recruiters now ask ME about the projects instead of the other way around.",
    name: "Lucas Ferreira",
    role: "Business Analytics, LSE",
    color: "bg-meadow",
  },
  {
    quote:
      "Filtering gigs by hours-per-week saved my GPA. I could freelance during study breaks without ever feeling overwhelmed.",
    name: "Hana Kobayashi",
    role: "Architecture, Melbourne",
    color: "bg-fern-light",
  },
  {
    quote:
      "ilrksy's matching felt eerily accurate — every gig suggestion actually fit my skill level and rate expectations.",
    name: "Omar Farouk",
    role: "Data Science, Waterloo",
    color: "bg-blossom",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative bg-forest-dark px-4 py-28 sm:px-6"
    >
      <div
        aria-hidden
        className="animate-blob-3 pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-fern/20 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-meadow">
            Student stories
          </span>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-tight text-cream">
            Real students. Real income. Real proof.
          </h2>
        </Reveal>

        <StaggerGroup className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <div className="glass-dark group flex h-full flex-col justify-between rounded-3xl p-7 transition-all duration-500 hover:-translate-y-2">
                <div>
                  <div className="flex gap-1 text-sunflower">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-cream/85">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-full font-display text-sm font-bold text-forest-dark ${t.color}`}
                  >
                    {t.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-cream">
                      {t.name}
                    </p>
                    <p className="text-xs text-cream/50">{t.role}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

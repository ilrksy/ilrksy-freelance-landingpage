import { Reveal } from "./Reveal";

const universities = [
  "Stanford",
  "NUS",
  "Oxford",
  "Toronto",
  "Monash",
  "Berkeley",
  "Melbourne",
  "LSE",
  "Waterloo",
  "UCL",
];

export function SocialProof() {
  const track = [...universities, ...universities];

  return (
    <section className="relative border-y border-forest/10 bg-mist/60 py-10">
      <Reveal>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-forest-dark/50">
          Trusted by ambitious students from
        </p>
      </Reveal>
      <div className="relative mt-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-mist/60 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-mist/60 to-transparent" />
        <div className="animate-marquee flex w-max gap-16 whitespace-nowrap">
          {track.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="font-display text-xl font-bold text-forest-dark/30 transition-colors hover:text-forest"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

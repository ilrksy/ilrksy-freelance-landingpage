import { Reveal } from "./Reveal";
import { WaitlistForm } from "./WaitlistForm";

export function CTA() {
  return (
    <section className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="animate-gradient relative overflow-hidden rounded-[2.5rem] bg-[linear-gradient(120deg,#3c4b33,#6f8d5e,#262f1f,#3c4b33)] px-8 py-16 text-center shadow-[0_50px_100px_-30px_rgba(12,15,10,0.5)] sm:px-16">
            <div
              aria-hidden
              className="animate-blob-2 absolute -left-16 -top-16 h-72 w-72 rounded-full bg-sunflower/25 blur-[100px]"
            />
            <div
              aria-hidden
              className="animate-blob-1 absolute -bottom-16 -right-16 h-72 w-72 rounded-full bg-peachtree/25 blur-[100px]"
            />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl font-display text-[clamp(1.9rem,4.5vw,3.2rem)] font-bold leading-tight text-cream">
                Your career doesn&apos;t start at graduation.
                <span className="block text-sunflower">It starts now.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-cream/70">
                Join thousands of students already earning, building
                portfolios, and getting ahead — before their classmates even
                start applying.
              </p>
              <div className="mx-auto mt-9 max-w-md">
                <WaitlistForm variant="dark" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

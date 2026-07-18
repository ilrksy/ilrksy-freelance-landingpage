import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "./Reveal";

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    description: "Everything you need to land your first paid gig.",
    features: [
      "Unlimited gig applications",
      "Student-verified profile",
      "Escrow-protected payments",
      "Community & study-friendly filters",
    ],
    cta: "Join free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "/month",
    description: "For students building a serious freelance career.",
    features: [
      "Everything in Starter",
      "Priority gig matching",
      "Mentor proposal reviews",
      "Auto-generated portfolio site",
      "Lower 5% service fee",
    ],
    cta: "Start free trial",
    highlight: true,
  },
  {
    name: "Campus",
    price: "Custom",
    period: "for universities",
    description: "Bring verified freelance experience to your students.",
    features: [
      "Career-office dashboard",
      "Cohort analytics & reporting",
      "Employer partnership network",
      "Dedicated success manager",
    ],
    cta: "Talk to us",
    highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-fern">
            Pricing
          </span>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-tight text-forest-dark">
            Fair pricing, built for student budgets
          </h2>
          <p className="mt-4 text-lg text-forest-dark/65">
            Start free. Upgrade only once ilrksy is already paying for
            itself.
          </p>
        </Reveal>

        <StaggerGroup className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <StaggerItem key={plan.name}>
              <div
                className={`relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-500 hover:-translate-y-2 ${
                  plan.highlight
                    ? "border-forest bg-forest text-cream shadow-[0_35px_80px_-25px_rgba(60,75,51,0.55)]"
                    : "border-forest/10 bg-white/70 text-forest-dark shadow-sm hover:shadow-[0_30px_60px_-25px_rgba(60,75,51,0.35)]"
                }`}
              >
                {plan.highlight && (
                  <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-sunflower px-3.5 py-1 text-xs font-bold text-forest-dark shadow-md">
                    <Sparkles className="h-3.5 w-3.5" /> Most popular
                  </span>
                )}
                <h3 className="font-display text-xl font-bold">
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 text-sm ${plan.highlight ? "text-cream/70" : "text-forest-dark/60"}`}
                >
                  {plan.description}
                </p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold">
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ${plan.highlight ? "text-cream/60" : "text-forest-dark/50"}`}
                  >
                    {plan.period}
                  </span>
                </div>

                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${plan.highlight ? "text-sunflower" : "text-fern"}`}
                      />
                      <span
                        className={plan.highlight ? "text-cream/85" : "text-forest-dark/75"}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/login?mode=signup"
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 active:scale-95 ${
                    plan.highlight
                      ? "bg-sunflower text-forest-dark hover:bg-sunflower-light"
                      : "bg-forest/10 text-forest hover:bg-forest hover:text-cream"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Search, Wallet2 } from "lucide-react";
import { Reveal } from "./Reveal";

const steps = [
  {
    icon: FileText,
    title: "1. Build your student profile",
    description:
      "Import your coursework, projects, and skills in minutes. Our AI writes a first-draft bio and highlights your strongest, most marketable skills.",
    stats: [
      { label: "Setup time", value: "6 min" },
      { label: "Profile views", value: "42/wk" },
    ],
  },
  {
    icon: Search,
    title: "2. Get matched with real clients",
    description:
      "Startups and local businesses post verified, budgeted projects. You get notified the moment a gig fits your skills, schedule, and rate.",
    stats: [
      { label: "New gigs daily", value: "180+" },
      { label: "Match accuracy", value: "94%" },
    ],
  },
  {
    icon: Wallet2,
    title: "3. Deliver work & get paid instantly",
    description:
      "Submit milestones inside ilrksy, get client sign-off, and funds are released from escrow straight to your account — no chasing invoices.",
    stats: [
      { label: "Avg. payout time", value: "2 hrs" },
      { label: "Payment success", value: "99.8%" },
    ],
  },
];

export function ProductShowcase() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <section id="showcase" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-fern">
            How it works
          </span>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-tight text-forest-dark">
            From lecture hall to your first invoice
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal delay={0.1} className="flex flex-col gap-3">
            {steps.map((s, i) => (
              <button
                key={s.title}
                onClick={() => setActive(i)}
                className={`group flex items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-400 ${
                  active === i
                    ? "border-fern/40 bg-white shadow-[0_20px_45px_-25px_rgba(60,75,51,0.4)]"
                    : "border-transparent hover:border-forest/10 hover:bg-white/50"
                }`}
              >
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors duration-300 ${
                    active === i
                      ? "bg-forest text-cream"
                      : "bg-forest/10 text-forest group-hover:bg-forest/20"
                  }`}
                >
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-forest-dark">
                    {s.title}
                  </h3>
                  {active === i && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.35 }}
                      className="mt-2 text-sm leading-relaxed text-forest-dark/65"
                    >
                      {s.description}
                    </motion.p>
                  )}
                </div>
              </button>
            ))}
          </Reveal>

          <Reveal delay={0.2}>
            <div className="relative rounded-[2rem] border border-forest/10 bg-gradient-to-br from-forest via-forest-dark to-earth p-2 shadow-[0_40px_90px_-30px_rgba(12,15,10,0.55)]">
              <div className="animate-gradient rounded-[1.6rem] bg-[linear-gradient(120deg,#6f8d5e,#bfc694,#e9c770,#efb9a5,#6f8d5e)] p-[2px]">
                <div className="relative overflow-hidden rounded-[1.5rem] bg-forest-dark p-8 sm:p-10">
                  <div
                    aria-hidden
                    className="animate-blob-1 absolute -right-10 -top-10 h-56 w-56 rounded-full bg-sunflower/20 blur-3xl"
                  />
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="relative"
                    >
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-meadow">
                        Live preview
                      </span>
                      <h3 className="mt-5 font-display text-2xl font-bold text-cream">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-cream/70">
                        {step.description}
                      </p>
                      <div className="mt-8 grid grid-cols-2 gap-4">
                        {step.stats.map((stat) => (
                          <div
                            key={stat.label}
                            className="rounded-2xl bg-white/10 p-4 backdrop-blur"
                          >
                            <p className="font-display text-2xl font-bold text-sunflower">
                              {stat.value}
                            </p>
                            <p className="mt-1 text-xs text-cream/60">
                              {stat.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

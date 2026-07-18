"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";

const faqs = [
  {
    question: "Do I need prior freelance experience to join?",
    answer:
      "No. ilrksy is built for first-timers. Our onboarding helps you package coursework and personal projects into a profile that clients trust, and our starter gigs are scoped for beginners.",
  },
  {
    question: "How and when do I get paid?",
    answer:
      "Clients fund every project into escrow before work begins. Once you submit a milestone and the client approves it, funds are released to your ilrksy wallet within hours — withdraw anytime to your bank or card.",
  },
  {
    question: "Will freelancing interfere with my studies?",
    answer:
      "You're always in control. Set your weekly hour limit and availability, and our matching engine only shows gigs that fit — many students freelance just 3-5 hours a week around exams.",
  },
  {
    question: "What kind of gigs are available?",
    answer:
      "Everything from graphic design, web & app development, content writing, video editing, social media, data analysis, tutoring, to market research — sourced from real startups and small businesses.",
  },
  {
    question: "Is ilrksy only for certain majors?",
    answer:
      "Not at all. We have gigs spanning creative, technical, analytical, and business skills, so students from any faculty can find work that matches what they're studying — or what they love outside class.",
  },
  {
    question: "What does ilrksy take as a fee?",
    answer:
      "Starter is free with a standard 10% service fee on completed gigs. Pro members get a reduced 5% fee, priority matching, and mentor-reviewed proposals for $9/month.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-fern">
            FAQ
          </span>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-tight text-forest-dark">
            Questions? We&apos;ve got answers
          </h2>
        </Reveal>

        <div className="mt-14 flex flex-col gap-3">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <Reveal key={faq.question} delay={index * 0.05}>
                <div
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? "border-fern/30 bg-white"
                      : "border-forest/10 bg-white/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-base font-semibold text-forest-dark">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest/10 text-forest"
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <p className="px-6 pb-6 text-sm leading-relaxed text-forest-dark/65">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

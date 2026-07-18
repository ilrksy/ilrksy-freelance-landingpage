"use client";

import { motion } from "framer-motion";
import { Sparkles, Star, Users, Wallet } from "lucide-react";
import { AmbientBackground } from "./AmbientBackground";
import { WaitlistForm } from "./WaitlistForm";

const floatingCards = [
  {
    icon: Wallet,
    title: "Paid out",
    value: "$1,240",
    subtitle: "this month",
    position: "left-[-2rem] top-24 sm:left-[-3rem]",
    delay: 0.9,
  },
  {
    icon: Star,
    title: "Client rating",
    value: "4.9/5",
    subtitle: "on 38 gigs",
    position: "right-[-1rem] top-6 sm:right-[-3rem]",
    delay: 1.1,
  },
  {
    icon: Users,
    title: "Active students",
    value: "12,400+",
    subtitle: "across 60 campuses",
    position: "right-2 bottom-[-1.5rem] sm:right-6",
    delay: 1.3,
  },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-24 pt-36 sm:pt-44"
    >
      <AmbientBackground />

      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-forest-dark shadow-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-sunflower" />
          Built for university freelancers
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-4xl font-display text-[clamp(2.4rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-tight text-forest-dark"
        >
          Get freelance work
          <span className="block text-gradient">before your first job.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-2xl text-balance text-lg text-forest-dark/70 sm:text-xl"
        >
          ilrksy connects university students with real paid projects from
          startups and small businesses — so you graduate with income,
          experience, and a portfolio, not just a degree.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 w-full max-w-lg"
        >
          <WaitlistForm />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 flex -space-x-3"
        >
          {["#efb9a5", "#bfc694", "#c7d6e3", "#e9c770", "#6f8d5e"].map(
            (color, i) => (
              <span
                key={color}
                style={{ backgroundColor: color, zIndex: 10 - i }}
                className="h-9 w-9 rounded-full border-2 border-cream shadow-sm"
              />
            ),
          )}
          <span className="ml-5 flex items-center text-sm font-medium text-forest-dark/70">
            Loved by 12,400+ students already earning
          </span>
        </motion.div>

        {/* Product preview with ambient floating stat cards */}
        <div className="relative mt-20 w-full max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[2rem] border border-forest/10 bg-white/70 p-2 shadow-[0_40px_100px_-30px_rgba(60,75,51,0.45)] backdrop-blur"
          >
            <div className="animate-gradient rounded-[1.6rem] bg-[linear-gradient(120deg,#3c4b33,#6f8d5e,#bfc694,#e9c770,#3c4b33)] p-[3px]">
              <div className="rounded-[1.5rem] bg-cream/95 p-6 sm:p-10">
                <div className="flex items-center justify-between border-b border-forest/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-peachtree" />
                    <span className="h-3 w-3 rounded-full bg-sunflower" />
                    <span className="h-3 w-3 rounded-full bg-fern" />
                  </div>
                  <span className="font-display text-sm font-semibold text-forest-dark/60">
                    ilrksy · dashboard
                  </span>
                </div>
                <div className="mt-6 grid gap-4 text-left sm:grid-cols-3">
                  {[
                    { label: "Open gigs near you", value: "128" },
                    { label: "Avg. project payout", value: "$310" },
                    { label: "Time to first client", value: "9 days" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl bg-white/70 p-5 shadow-sm ring-1 ring-forest/5"
                    >
                      <p className="font-display text-2xl font-bold text-forest">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs text-forest-dark/60">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {floatingCards.map((card) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: card.delay,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`animate-float glass absolute hidden w-44 rounded-2xl p-4 text-left shadow-glow sm:block ${card.position}`}
            >
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-forest text-cream">
                  <card.icon className="h-4 w-4" />
                </span>
                <span className="text-xs font-medium text-forest-dark/60">
                  {card.title}
                </span>
              </div>
              <p className="mt-2 font-display text-lg font-bold text-forest-dark">
                {card.value}
              </p>
              <p className="text-xs text-forest-dark/50">{card.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

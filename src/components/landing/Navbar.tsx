"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Leaf, ArrowRight } from "lucide-react";

const links = [
  { href: "#features", label: "Features" },
  { href: "#showcase", label: "Product" },
  { href: "#benefits", label: "Benefits" },
  { href: "#testimonials", label: "Stories" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 ${
          scrolled
            ? "glass shadow-[0_10px_40px_-15px_rgba(60,75,51,0.35)]"
            : "bg-transparent"
        }`}
      >
        <Link href="#top" className="flex items-center gap-2 group">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-forest text-cream shadow-glow transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            <Leaf className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-forest">
            ilrksy
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative rounded-full px-4 py-2 text-sm font-medium text-forest-dark/80 transition-colors hover:text-forest hover:bg-forest/5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-full px-4 py-2 text-sm font-semibold text-forest-dark transition-colors hover:text-forest"
          >
            Log in
          </Link>
          <Link
            href="/login?mode=signup"
            className="group inline-flex items-center gap-1.5 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream shadow-glow transition-all duration-300 hover:bg-forest-dark hover:shadow-[0_18px_45px_-15px_rgba(60,75,51,0.6)] active:scale-95"
          >
            Get started
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="grid h-10 w-10 place-items-center rounded-xl text-forest md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -12, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl md:hidden"
          >
            <div className="glass flex flex-col gap-1 p-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-forest-dark hover:bg-forest/5"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-forest/10 pt-3">
                <Link
                  href="/login"
                  className="rounded-xl px-4 py-3 text-center text-sm font-semibold text-forest-dark hover:bg-forest/5"
                >
                  Log in
                </Link>
                <Link
                  href="/login?mode=signup"
                  className="rounded-xl bg-forest px-4 py-3 text-center text-sm font-semibold text-cream"
                >
                  Get started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import Link from "next/link";
import { Leaf } from "lucide-react";
import type { SVGProps } from "react";

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.3 3H21l-6.7 7.6L22.2 21h-6.4l-5-6.5L4.9 21H2.1l7.2-8.2L1.8 3h6.5l4.5 6z" />
    </svg>
  );
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97V21H9z" />
    </svg>
  );
}

const columns = [
  {
    title: "Product",
    links: ["Features", "Product", "Pricing", "Benefits"],
  },
  {
    title: "Students",
    links: ["Browse gigs", "Success stories", "Career resources", "Mentors"],
  },
  {
    title: "Company",
    links: ["About us", "Careers", "Press", "Contact"],
  },
  {
    title: "Legal",
    links: ["Privacy policy", "Terms of service", "Trust & safety"],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-forest/10 bg-mist/50 px-4 pb-10 pt-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link href="#top" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-forest text-cream">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-bold text-forest">
                ilrksy
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-forest-dark/60">
              The freelance platform built for university students to earn,
              learn, and build a portfolio before graduation.
            </p>
            <div className="mt-6 flex gap-3">
              {[InstagramIcon, XIcon, LinkedinIcon].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid h-9 w-9 place-items-center rounded-full bg-forest/10 text-forest transition-all duration-300 hover:-translate-y-1 hover:bg-forest hover:text-cream"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="font-display text-sm font-bold text-forest-dark">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-forest-dark/60 transition-colors hover:text-fern"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-forest/10 pt-8 text-sm text-forest-dark/50 sm:flex-row">
          <p>© {new Date().getFullYear()} ilrksy. All rights reserved.</p>
          <p>Made with 🌿 for students who don&apos;t wait.</p>
        </div>
      </div>
    </footer>
  );
}

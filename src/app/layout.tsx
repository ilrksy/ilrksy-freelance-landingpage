import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Sora, Inter } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ilrksy — Freelance Before You Graduate",
  description:
    "ilrksy helps university students land real freelance projects, build a portfolio, and get paid — before they even apply for their first job.",
  keywords: [
    "ilrksy",
    "student freelancing",
    "university freelance platform",
    "gig economy for students",
    "campus freelancers",
  ],
  openGraph: {
    title: "ilrksy — Freelance Before You Graduate",
    description:
      "Turn your skills into real income and real experience while you're still in school.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body className="bg-cream text-earth antialiased font-body selection:bg-sunflower">
        {children}
      </body>
    </html>
  );
}

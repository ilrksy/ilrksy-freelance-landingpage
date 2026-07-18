import Link from "next/link";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { Leaf, Wallet, Star, Briefcase, ArrowUpRight } from "lucide-react";
import { db } from "@/db";
import { users } from "@/db/schema";
import { getSessionUserId } from "@/lib/auth";
import { LogoutButton } from "@/components/dashboard/LogoutButton";

export const dynamic = "force-dynamic";

const gigs = [
  {
    title: "Design a landing page for a campus startup",
    budget: "$260",
    tag: "Design",
  },
  {
    title: "Write 6 blog posts on sustainable fashion",
    budget: "$180",
    tag: "Writing",
  },
  {
    title: "Build a booking form with React",
    budget: "$420",
    tag: "Development",
  },
];

export default async function DashboardPage() {
  const userId = await getSessionUserId();
  if (!userId) {
    redirect("/login");
  }

  const [user] = await db
    .select({ id: users.id, name: users.name, email: users.email })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  if (!user) {
    redirect("/login");
  }

  const firstName = user.name.split(" ")[0];

  return (
    <main className="relative min-h-screen overflow-hidden bg-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_100%_at_50%_-10%,#fbf6ec_0%,#f4ecd9_55%,#e9dfc4_100%)]"
      />
      <div
        aria-hidden
        className="animate-blob-1 pointer-events-none absolute -left-32 -top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-fern/25 blur-[110px]"
      />
      <div
        aria-hidden
        className="animate-blob-2 pointer-events-none absolute right-[-10rem] top-1/4 -z-10 h-[26rem] w-[26rem] rounded-full bg-sunflower/25 blur-[110px]"
      />

      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-forest text-cream">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-bold text-forest">
            ilrksy
          </span>
        </Link>
        <LogoutButton />
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="glass rounded-3xl p-8 sm:p-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-fern">
            Dashboard
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-forest-dark sm:text-4xl">
            Welcome back, {firstName} 🌿
          </h1>
          <p className="mt-2 max-w-xl text-forest-dark/65">
            You&apos;re logged in as{" "}
            <span className="font-semibold text-forest-dark">
              {user.email}
            </span>
            . Here&apos;s what&apos;s waiting for you today.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {[
            { icon: Wallet, label: "Wallet balance", value: "$0.00" },
            { icon: Briefcase, label: "Active gigs", value: "0" },
            { icon: Star, label: "Profile rating", value: "New" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-forest/10 bg-white/70 p-6 shadow-sm backdrop-blur"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-forest/10 text-forest">
                <stat.icon className="h-5 w-5" />
              </span>
              <p className="mt-4 font-display text-2xl font-bold text-forest-dark">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-forest-dark/55">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-forest/10 bg-white/70 p-8 shadow-sm backdrop-blur">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-forest-dark">
              Recommended gigs for you
            </h2>
            <span className="text-xs font-semibold text-fern">
              Matched to your profile
            </span>
          </div>
          <div className="mt-6 flex flex-col divide-y divide-forest/5">
            {gigs.map((gig) => (
              <div
                key={gig.title}
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-forest/5 hover:px-3 hover:rounded-xl"
              >
                <div>
                  <span className="rounded-full bg-fern/10 px-2.5 py-0.5 text-xs font-semibold text-fern">
                    {gig.tag}
                  </span>
                  <p className="mt-2 font-medium text-forest-dark">
                    {gig.title}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-display font-bold text-forest">
                    {gig.budget}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-forest-dark/40 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

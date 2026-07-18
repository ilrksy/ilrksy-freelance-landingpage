"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent, type ChangeEvent, type ReactNode } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Leaf,
  Loader2,
  Lock,
  Mail,
  Sparkles,
  User,
  GraduationCap,
} from "lucide-react";

const perks = [
  "Verified gigs from real, paid clients",
  "Escrow-protected payments, every time",
  "A portfolio that builds itself as you work",
];

export function LoginExperience() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMode = searchParams.get("mode") === "signup" ? "signup" : "login";

  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    university: "",
    password: "",
  });

  function update(field: keyof typeof form) {
    return (e: ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/signup";
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "Something went wrong.");
      }
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function fillDemo() {
    setMode("login");
    setForm((prev) => ({
      ...prev,
      email: "demo@ilrksy.com",
      password: "demostudent123",
    }));
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-forest-dark px-4 py-16">
      {/* Ambient moving background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_20%_0%,#3c4b33_0%,#262f1f_45%,#0c0f0a_100%)]" />
        <div className="animate-blob-1 absolute -left-40 top-0 h-[36rem] w-[36rem] rounded-full bg-fern/30 blur-[120px]" />
        <div className="animate-blob-2 absolute right-[-10rem] top-1/3 h-[30rem] w-[30rem] rounded-full bg-sunflower/25 blur-[120px]" />
        <div className="animate-blob-3 absolute bottom-[-10rem] left-1/3 h-[32rem] w-[32rem] rounded-full bg-peachtree/20 blur-[120px]" />
        <div className="animate-blob-2 absolute bottom-0 right-0 h-[26rem] w-[26rem] rounded-full bg-meadow/20 blur-[130px]" />
        <svg className="absolute inset-0 h-full w-full opacity-[0.04]" width="100%" height="100%">
          <filter id="loginNoise">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#loginNoise)" />
        </svg>
      </div>

      <Link
        href="/"
        className="absolute left-6 top-6 z-20 flex items-center gap-2 text-cream/80 transition-colors hover:text-cream sm:left-10 sm:top-10"
      >
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 backdrop-blur">
          <Leaf className="h-5 w-5" />
        </span>
        <span className="font-display text-lg font-bold">ilrksy</span>
      </Link>

      <div className="relative z-10 grid w-full max-w-5xl gap-0 overflow-hidden rounded-[2rem] shadow-[0_60px_140px_-40px_rgba(0,0,0,0.7)] lg:grid-cols-2">
        {/* Left showcase panel */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass-dark relative hidden flex-col justify-between p-10 lg:flex"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-meadow">
              <Sparkles className="h-3.5 w-3.5" />
              Join 12,400+ student freelancers
            </span>
            <h2 className="mt-8 font-display text-3xl font-bold leading-tight text-cream">
              Your next paid project is one login away.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-cream/60">
              Access verified gigs, track your earnings, and manage every
              client conversation from one calm, focused dashboard.
            </p>
          </div>

          <ul className="mt-10 space-y-4">
            {perks.map((perk, i) => (
              <motion.li
                key={perk}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.5 }}
                className="flex items-center gap-3 text-sm text-cream/80"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-fern/30 text-meadow">
                  <Leaf className="h-3.5 w-3.5" />
                </span>
                {perk}
              </motion.li>
            ))}
          </ul>

          <div className="mt-10 rounded-2xl bg-white/5 p-5">
            <div className="flex -space-x-2">
              {["#efb9a5", "#bfc694", "#c7d6e3", "#e9c770"].map((c) => (
                <span
                  key={c}
                  style={{ backgroundColor: c }}
                  className="h-8 w-8 rounded-full border-2 border-forest-dark"
                />
              ))}
            </div>
            <p className="mt-3 text-xs text-cream/60">
              &ldquo;Best decision of my university years — paid my rent
              freelancing for two semesters.&rdquo;
            </p>
            <p className="mt-2 text-xs font-semibold text-cream/80">
              — Amara O., Design Student
            </p>
          </div>
        </motion.div>

        {/* Right form panel */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass relative flex flex-col justify-center p-8 sm:p-12"
        >
          <div className="mb-8 flex rounded-full bg-forest/5 p-1">
            {(["login", "signup"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`relative flex-1 rounded-full py-2.5 text-sm font-semibold transition-colors duration-300 ${
                  mode === m ? "text-cream" : "text-forest-dark/60"
                }`}
              >
                {mode === m && (
                  <motion.span
                    layoutId="mode-pill"
                    className="absolute inset-0 rounded-full bg-forest shadow-glow"
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  />
                )}
                <span className="relative z-10">
                  {m === "login" ? "Log in" : "Sign up"}
                </span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="font-display text-2xl font-bold text-forest-dark">
                {mode === "login" ? "Welcome back" : "Create your account"}
              </h1>
              <p className="mt-1.5 text-sm text-forest-dark/60">
                {mode === "login"
                  ? "Log in to see new gigs matched to you."
                  : "Takes less than a minute. No credit card needed."}
              </p>

              <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4">
                {mode === "signup" && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FieldWrap icon={User} label="Full name">
                      <input
                        required
                        value={form.name}
                        onChange={update("name")}
                        placeholder="Amara Osei"
                        className="peer w-full bg-transparent text-sm text-forest-dark outline-none placeholder:text-forest-dark/30"
                      />
                    </FieldWrap>
                    <FieldWrap icon={GraduationCap} label="University">
                      <input
                        value={form.university}
                        onChange={update("university")}
                        placeholder="Optional"
                        className="peer w-full bg-transparent text-sm text-forest-dark outline-none placeholder:text-forest-dark/30"
                      />
                    </FieldWrap>
                  </div>
                )}

                <FieldWrap icon={Mail} label="Email address">
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@university.edu"
                    className="peer w-full bg-transparent text-sm text-forest-dark outline-none placeholder:text-forest-dark/30"
                  />
                </FieldWrap>

                <FieldWrap icon={Lock} label="Password">
                  <input
                    required
                    minLength={8}
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={update("password")}
                    placeholder="At least 8 characters"
                    className="peer w-full bg-transparent text-sm text-forest-dark outline-none placeholder:text-forest-dark/30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="text-forest-dark/40 transition-colors hover:text-forest"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </FieldWrap>

                {mode === "login" && (
                  <div className="flex items-center justify-between text-xs">
                    <label className="flex items-center gap-2 text-forest-dark/60">
                      <input
                        type="checkbox"
                        className="h-3.5 w-3.5 rounded border-forest/30 text-fern focus:ring-fern"
                      />
                      Remember me
                    </label>
                    <button
                      type="button"
                      onClick={fillDemo}
                      className="font-semibold text-fern hover:text-forest"
                    >
                      Use demo account
                    </button>
                  </div>
                )}

                <AnimatePresence>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="rounded-xl bg-peachtree/20 px-4 py-2.5 text-xs font-medium text-[#a15c42]"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  disabled={loading}
                  className="group mt-2 flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 text-sm font-semibold text-cream shadow-glow transition-all duration-300 hover:bg-forest-dark disabled:opacity-70"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      {mode === "login" ? "Log in" : "Create account"}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </motion.button>
              </form>

              <p className="mt-6 text-center text-xs text-forest-dark/50">
                {mode === "login" ? (
                  <>
                    New to ilrksy?{" "}
                    <button
                      onClick={() => setMode("signup")}
                      className="font-semibold text-fern hover:text-forest"
                    >
                      Create a free account
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <button
                      onClick={() => setMode("login")}
                      className="font-semibold text-fern hover:text-forest"
                    >
                      Log in
                    </button>
                  </>
                )}
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

function FieldWrap({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Mail;
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="group block">
      <span className="mb-1.5 block text-xs font-medium text-forest-dark/50">
        {label}
      </span>
      <div className="flex items-center gap-3 rounded-xl border border-forest/10 bg-white px-4 py-3 transition-all duration-300 focus-within:border-fern focus-within:ring-2 focus-within:ring-fern/20">
        <Icon className="h-4 w-4 shrink-0 text-forest-dark/40" />
        {children}
      </div>
    </label>
  );
}

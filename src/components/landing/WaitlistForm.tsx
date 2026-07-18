"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

export function WaitlistForm({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const [email, setEmail] = useState("");
  const [university, setUniversity] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, university }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "Something went wrong.");
      }
      setStatus("success");
      setMessage(data.message ?? "You're on the list!");
      setEmail("");
      setUniversity("");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  }

  const isDark = variant === "dark";

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className={`flex flex-col gap-3 sm:flex-row sm:items-center ${
          isDark ? "" : ""
        }`}
      >
        <div className="flex flex-1 flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            placeholder="you@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full rounded-full px-5 py-3.5 text-sm font-medium outline-none transition-all duration-300 focus:ring-2 ${
              isDark
                ? "bg-white/10 text-cream placeholder:text-cream/50 ring-1 ring-white/20 focus:ring-sunflower"
                : "bg-white text-forest-dark placeholder:text-forest-dark/40 ring-1 ring-forest/10 focus:ring-fern"
            }`}
          />
        </div>
        <motion.button
          whileTap={{ scale: 0.96 }}
          type="submit"
          disabled={status === "loading"}
          className={`group inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold shadow-glow transition-all duration-300 disabled:opacity-70 ${
            isDark
              ? "bg-sunflower text-forest-dark hover:bg-sunflower-light"
              : "bg-forest text-cream hover:bg-forest-dark"
          }`}
        >
          {status === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              Join free
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </>
          )}
        </motion.button>
      </form>
      {message && (
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-3 flex items-center gap-2 text-sm font-medium ${
            status === "error"
              ? "text-peachtree"
              : isDark
                ? "text-meadow"
                : "text-fern"
          }`}
        >
          {status === "success" && <CheckCircle2 className="h-4 w-4" />}
          {message}
        </motion.p>
      )}
      <p
        className={`mt-3 text-xs ${isDark ? "text-cream/50" : "text-forest-dark/50"}`}
      >
        No spam. No credit card. Just your next opportunity.
      </p>
    </div>
  );
}

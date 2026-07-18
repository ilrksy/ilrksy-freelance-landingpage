import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginExperience } from "@/components/login/LoginExperience";

export const metadata: Metadata = {
  title: "Log in — ilrksy",
  description:
    "Log in or create your free ilrksy account to start freelancing as a university student.",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-forest-dark" />}>
      <LoginExperience />
    </Suspense>
  );
}

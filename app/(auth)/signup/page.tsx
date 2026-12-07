import type { Metadata } from "next";

import { AuthShell } from "@/components/auth/auth-shell";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = { title: "Create account" };

export default function SignupPage() {
  return (
    <AuthShell
      eyebrow="Get started free"
      title="Create your MarketMate account"
      subtitle="Set up your workspace in under two minutes. No credit card, no marketing experience needed."
    >
      <SignupForm />
    </AuthShell>
  );
}

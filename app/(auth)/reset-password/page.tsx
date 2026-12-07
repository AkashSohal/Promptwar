import type { Metadata } from "next";
import Link from "next/link";

import { AuthShell } from "@/components/auth/auth-shell";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = { title: "Set a new password" };

export default function ResetPasswordPage() {
  return (
    <AuthShell
      eyebrow="Almost there"
      title="Choose a new password"
      subtitle="Make it strong and memorable — you will use it to sign in to your workspace."
    >
      <ResetPasswordForm />
      <p className="mt-6 text-center text-xs text-muted-foreground">
        Reset links expire after a short time.{" "}
        <Link href="/forgot-password" className="font-semibold text-primary hover:text-primary/80">
          Request a new one
        </Link>
      </p>
    </AuthShell>
  );
}

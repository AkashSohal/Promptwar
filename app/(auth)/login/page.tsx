import type { Metadata } from "next";

import { AuthShell } from "@/components/auth/auth-shell";
import { FormAlert } from "@/components/auth/form-alert";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; message?: string }>;
}) {
  const params = await searchParams;

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Sign in to your workspace"
      subtitle="Pick up where you left off and keep your marketing momentum going."
    >
      {params.message && (
        <div className="mb-6">
          <FormAlert message={params.message} />
        </div>
      )}
      <LoginForm next={params.next} />
    </AuthShell>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import { useActionState } from "react";
import { ArrowLeft, Send } from "lucide-react";

import { forgotPasswordAction } from "@/app/(auth)/actions";
import { EmailInput } from "@/components/auth/email-input";
import { FormAlert } from "@/components/auth/form-alert";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState(forgotPasswordAction, null);

  return (
    <div className="space-y-6">
      <FormAlert error={state?.error} message={state?.message} />

      {!state?.message && (
        <form action={formAction} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email address</Label>
            <EmailInput
              id="email"
              name="email"
              placeholder="you@business.com"
              autoComplete="email"
              required
            />
          </div>

          <Button type="submit" loading={pending} className="w-full" size="lg">
            <Send />
            Send reset link
          </Button>
        </form>
      )}

      <Link
        href="/login"
        className="flex items-center justify-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to sign in
      </Link>
    </div>
  );
}

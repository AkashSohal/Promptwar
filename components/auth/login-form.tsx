"use client";

import * as React from "react";
import Link from "next/link";
import { useActionState } from "react";
import { ArrowRight } from "lucide-react";

import { signInAction } from "@/app/(auth)/actions";
import { EmailInput } from "@/components/auth/email-input";
import { FormAlert } from "@/components/auth/form-alert";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function LoginForm({ next }: { next?: string }) {
  const [state, formAction, pending] = useActionState(signInAction, null);

  return (
    <div className="space-y-6">
      <FormAlert error={state?.error} message={state?.message} />

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="next" value={next ?? "/dashboard"} />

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

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="password"
            name="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />
        </div>

        <Button type="submit" loading={pending} className="mt-2 w-full" size="lg">
          Sign in
          {!pending && <ArrowRight />}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        New to MarketMate?{" "}
        <Link href="/signup" className="font-semibold text-primary hover:text-primary/80">
          Create a free account
        </Link>
      </p>

      <div className="rounded-xl border border-border/70 bg-slate-50/60 px-4 py-3 text-center text-xs text-muted-foreground">
        Just exploring?{" "}
        <Link href="/dashboard" className="font-semibold text-primary hover:text-primary/80">
          Open the demo dashboard
        </Link>
      </div>
    </div>
  );
}

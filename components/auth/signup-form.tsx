"use client";

import * as React from "react";
import Link from "next/link";
import { useActionState } from "react";
import { ArrowRight, Sparkles, User } from "lucide-react";

import { signUpAction } from "@/app/(auth)/actions";
import { EmailInput } from "@/components/auth/email-input";
import { FormAlert } from "@/components/auth/form-alert";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SignupForm() {
  const [state, formAction, pending] = useActionState(signUpAction, null);

  return (
    <div className="space-y-6">
      <FormAlert error={state?.error} message={state?.message} />

      <form action={formAction} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="fullName">Full name</Label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
            <Input
              id="fullName"
              name="fullName"
              placeholder="Maya Chen"
              autoComplete="name"
              className="pl-10"
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">Work email</Label>
          <EmailInput
            id="email"
            name="email"
            placeholder="you@business.com"
            autoComplete="email"
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <PasswordInput
            id="password"
            name="password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            minLength={8}
            required
          />
          <p className="text-[11px] text-muted-foreground">
            Use 8+ characters with a mix of letters and numbers.
          </p>
        </div>

        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
          <input
            type="checkbox"
            required
            className="mt-0.5 h-4 w-4 rounded border-input text-primary accent-[hsl(var(--primary))] focus:ring-primary/30"
          />
          <span>
            I agree to the MarketMate{" "}
            <span className="font-medium text-foreground">Terms of Service</span> and{" "}
            <span className="font-medium text-foreground">Privacy Policy</span>.
          </span>
        </label>

        <Button type="submit" loading={pending} className="mt-1 w-full" size="lg">
          <Sparkles />
          Create free account
          {!pending && <ArrowRight />}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary hover:text-primary/80">
          Log in
        </Link>
      </p>
    </div>
  );
}

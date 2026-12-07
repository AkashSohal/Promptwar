"use client";

import * as React from "react";
import { useActionState } from "react";
import { KeyRound } from "lucide-react";

import { resetPasswordAction } from "@/app/(auth)/actions";
import { FormAlert } from "@/components/auth/form-alert";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function ResetPasswordForm() {
  const [state, formAction, pending] = useActionState(resetPasswordAction, null);

  return (
    <div className="space-y-6">
      <FormAlert error={state?.error} message={state?.message} />

      <form action={formAction} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="password">New password</Label>
          <PasswordInput
            id="password"
            name="password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="confirmPassword">Confirm new password</Label>
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Re-enter your new password"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </div>

        <Button type="submit" loading={pending} className="w-full" size="lg">
          <KeyRound />
          Update password
        </Button>
      </form>
    </div>
  );
}

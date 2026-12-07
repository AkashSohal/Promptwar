"use client";

import { Save } from "lucide-react";
import { useActionState } from "react";

import { updateProfileAction } from "@/app/actions/settings";
import { FormAlert } from "@/components/auth/form-alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ProfileForm({
  fullName,
  email,
  readOnly,
}: {
  fullName: string;
  email: string;
  readOnly: boolean;
}) {
  const [state, formAction, pending] = useActionState(updateProfileAction, null);

  return (
    <form action={formAction} className="space-y-4">
      <FormAlert error={state?.error} message={state?.success} />

      <div className="space-y-1.5">
        <Label htmlFor="fullName">Full name</Label>
        <Input
          id="fullName"
          name="fullName"
          defaultValue={fullName}
          placeholder="Your name"
          disabled={readOnly}
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          type="email"
          value={email}
          readOnly
          disabled
          className="bg-slate-50 text-muted-foreground"
        />
        <p className="text-[11px] text-muted-foreground">
          Your email is used for sign-in and cannot be changed here.
        </p>
      </div>

      <div className="flex justify-end pt-1">
        <Button type="submit" loading={pending} disabled={readOnly}>
          <Save />
          Save changes
        </Button>
      </div>
    </form>
  );
}

"use client";

import * as React from "react";
import { CalendarPlus, Info, Plus, Sparkles } from "lucide-react";
import { useActionState } from "react";

import { createCampaignAction } from "@/app/actions/campaigns";
import { FormAlert } from "@/components/auth/form-alert";
import { CopyButton } from "@/components/dashboard/copy-button";
import { Button } from "@/components/ui/button";
import { FormSelect } from "@/components/ui/form-select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CAMPAIGN_CHANNELS,
  CAMPAIGN_OBJECTIVES,
  CAMPAIGN_STATUSES,
} from "@/lib/constants";
import { titleCase } from "@/lib/utils";

export function CampaignForm({
  readOnly,
  defaultName,
  defaultProduct,
  defaultChannel,
  defaultAudience,
}: {
  readOnly: boolean;
  defaultName?: string;
  defaultProduct?: string;
  defaultChannel?: string;
  defaultAudience?: string;
}) {
  const [state, formAction, pending] = useActionState(createCampaignAction, null);
  const formRef = React.useRef<HTMLFormElement>(null);
  const [aiProduct, setAiProduct] = React.useState(defaultProduct ?? "");
  const [aiAudience, setAiAudience] = React.useState(defaultAudience ?? "");
  const [aiPending, setAiPending] = React.useState(false);
  const [aiError, setAiError] = React.useState("");
  const [generated, setGenerated] = React.useState<{
    result: { name: string; strategy: string; platform: string; audience: string; schedule: string };
    saved: boolean;
    warning?: string;
  } | null>(null);

  const statusOptions = CAMPAIGN_STATUSES.map((status) => titleCase(status));
  const channelDefault = CAMPAIGN_CHANNELS.includes(defaultChannel ?? "")
    ? defaultChannel
    : "Instagram";

  async function generateCampaign() {
    const formData = new FormData(formRef.current ?? undefined);
    setAiPending(true);
    setAiError("");
    setGenerated(null);
    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "campaign",
          productName: aiProduct,
          audience: aiAudience,
          objective: formData.get("objective"),
          budget: formData.get("budget"),
        }),
      });
      const payload = (await response.json()) as {
        error?: string;
        warning?: string;
        saved?: boolean;
        result?: { name: string; strategy: string; platform: string; audience: string; schedule: string };
      };
      if (!response.ok || !payload.result) {
        setAiError(payload.error ?? "Could not generate a campaign. Please try again.");
      } else {
        setGenerated({ result: payload.result, saved: Boolean(payload.saved), warning: payload.warning });
      }
    } catch {
      setAiError("Could not reach the generator. Check your connection and try again.");
    } finally {
      setAiPending(false);
    }
  }

  return (
    <div className="rounded-2xl border border-border/70 bg-white shadow-soft xl:sticky xl:top-24">
      <div className="border-b border-border/70 px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg brand-gradient text-white">
            <CalendarPlus className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-display text-base font-bold text-foreground">Plan a campaign</h2>
            <p className="text-xs text-muted-foreground">Turn an idea into a trackable plan.</p>
          </div>
        </div>
      </div>

      <form ref={formRef} action={formAction} className="space-y-4 p-5">
        {readOnly && (
          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-[11px] leading-relaxed text-amber-900">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Demo mode is read-only. Connect Supabase to create campaigns.
          </div>
        )}

        <FormAlert error={state?.error} message={state?.success} />

        <div className="space-y-3 rounded-xl border border-primary/15 bg-primary-soft/30 p-3.5">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Sparkles className="h-4 w-4 text-primary" />
            Generate campaign with AI
          </div>
          <Input
            value={aiProduct}
            onChange={(event) => setAiProduct(event.target.value)}
            placeholder="Product or service"
            aria-label="Campaign product or service"
            maxLength={100}
          />
          <Input
            value={aiAudience}
            onChange={(event) => setAiAudience(event.target.value)}
            placeholder="Target audience"
            aria-label="Campaign target audience"
            maxLength={200}
          />
          <Button type="button" variant="outline" loading={aiPending} onClick={generateCampaign} className="w-full">
            <Sparkles />
            Generate and save campaign
          </Button>
          <FormAlert error={aiError} />
          {generated && (
            <div className="space-y-2 rounded-lg border border-border bg-white p-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold">{generated.result.name}</p>
                <CopyButton
                  size="icon-sm"
                  value={`${generated.result.name}\n\n${generated.result.strategy}\n\nPlatform: ${generated.result.platform}\nAudience: ${generated.result.audience}\nSchedule: ${generated.result.schedule}`}
                />
              </div>
              <p>{generated.result.strategy}</p>
              <p><strong>Platform:</strong> {generated.result.platform} · <strong>Audience:</strong> {generated.result.audience}</p>
              <p><strong>Schedule:</strong> {generated.result.schedule}</p>
              <p className={generated.warning ? "text-amber-700" : "text-emerald-700"}>
                {generated.warning ?? (generated.saved ? "Saved to your campaign planner." : "Generated in demo mode; not saved.")}
              </p>
            </div>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="campaignProduct">Product</Label>
            <Input
              id="campaignProduct"
              name="product"
              placeholder="Product or service"
              defaultValue={defaultProduct}
              maxLength={100}
              disabled={readOnly}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="campaignAudience">Target audience</Label>
            <Input
              id="campaignAudience"
              name="audience"
              placeholder="Who is this campaign for?"
              defaultValue={defaultAudience}
              maxLength={200}
              disabled={readOnly}
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="campaignName">Campaign name</Label>
          <Input
            id="campaignName"
            name="name"
            placeholder="Spring menu launch"
            defaultValue={defaultName}
            disabled={readOnly}
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Objective</Label>
            <FormSelect
              name="objective"
              options={CAMPAIGN_OBJECTIVES}
              defaultValue={CAMPAIGN_OBJECTIVES[0]}
              disabled={readOnly}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Main channel</Label>
            <FormSelect
              name="channel"
              options={CAMPAIGN_CHANNELS}
              defaultValue={channelDefault}
              disabled={readOnly}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="budget">Budget (USD)</Label>
            <Input
              id="budget"
              name="budget"
              type="number"
              min="0"
              step="10"
              placeholder="0"
              defaultValue="0"
              disabled={readOnly}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Status</Label>
            <FormSelect
              name="status"
              options={statusOptions}
              defaultValue="Draft"
              disabled={readOnly}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="startDate">Start date</Label>
            <Input id="startDate" name="startDate" type="date" disabled={readOnly} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="endDate">End date</Label>
            <Input id="endDate" name="endDate" type="date" disabled={readOnly} />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="campaignDescription">Description</Label>
          <Textarea
            id="campaignDescription"
            name="description"
            placeholder="What will you promote, where, and what does success look like?"
            rows={3}
            disabled={readOnly}
          />
        </div>

        <Button type="submit" loading={pending} disabled={readOnly} className="w-full">
          <Plus />
          Add campaign
        </Button>
        <p className="text-center text-[10.5px] leading-relaxed text-muted-foreground">
          You can update the status at any time. Analytics feed into your dashboard automatically.
        </p>
      </form>
    </div>
  );
}

"use client";

import * as React from "react";
import { Info, Sparkles, Tag } from "lucide-react";
import { useActionState } from "react";

import { createOfferAction } from "@/app/actions/offers";
import { FormAlert } from "@/components/auth/form-alert";
import { CopyButton } from "@/components/dashboard/copy-button";
import { Button } from "@/components/ui/button";
import { FormSelect } from "@/components/ui/form-select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CAMPAIGN_CHANNELS, CONTENT_GOALS } from "@/lib/constants";

export function OfferForm({
  readOnly,
  defaultName,
  defaultProductName,
  defaultProductPrice,
}: {
  readOnly: boolean;
  defaultName?: string;
  defaultProductName?: string;
  defaultProductPrice?: number | null;
}) {
  const [state, formAction, pending] = useActionState(createOfferAction, null);
  const [productName, setProductName] = React.useState(defaultProductName ?? "");
  const [price, setPrice] = React.useState(defaultProductPrice == null ? "" : String(defaultProductPrice));
  const [aiPending, setAiPending] = React.useState(false);
  const [aiError, setAiError] = React.useState("");
  const [generated, setGenerated] = React.useState<{
    discounts: string[];
    festivalOffers: string[];
    bundleOffers: string[];
  } | null>(null);

  async function generateOffers() {
    setAiPending(true);
    setAiError("");
    setGenerated(null);
    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "offer", productName, price }),
      });
      const payload = (await response.json()) as {
        error?: string;
        result?: { discounts: string[]; festivalOffers: string[]; bundleOffers: string[] };
      };
      if (!response.ok || !payload.result) {
        setAiError(payload.error ?? "Could not generate offer ideas. Please try again.");
      } else {
        setGenerated(payload.result);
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
            <Tag className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-display text-base font-bold text-foreground">Create an offer</h2>
            <p className="text-xs text-muted-foreground">Discounts that are easy to act on.</p>
          </div>
        </div>
      </div>

      <form action={formAction} className="space-y-4 p-5">
        {readOnly && (
          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-[11px] leading-relaxed text-amber-900">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Demo mode is read-only. Connect Supabase to create offers.
          </div>
        )}

        <FormAlert error={state?.error} message={state?.success} />

        <div className="space-y-3 rounded-xl border border-primary/15 bg-primary-soft/30 p-3.5">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Sparkles className="h-4 w-4 text-primary" />
            Generate offer ideas
          </div>
          <Input
            value={productName}
            onChange={(event) => setProductName(event.target.value)}
            placeholder="Product or service"
            aria-label="Offer product or service"
            maxLength={100}
          />
          <Input
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Product price"
            aria-label="Product price"
          />
          <Button type="button" variant="outline" loading={aiPending} onClick={generateOffers} className="w-full">
            <Sparkles />
            Suggest discounts and bundles
          </Button>
          <FormAlert error={aiError} />
          {generated && (
            <div className="space-y-3 rounded-lg border border-border bg-white p-3 text-xs">
              {([
                ["Discount suggestions", generated.discounts],
                ["Festival offers", generated.festivalOffers],
                ["Bundle offers", generated.bundleOffers],
              ] as [string, string[]][]).map(([label, ideas]) => (
                <div key={label}>
                  <p className="mb-1 font-semibold">{label}</p>
                  <ul className="list-inside list-disc space-y-1">
                    {ideas.map((idea) => <li key={idea}>{idea}</li>)}
                  </ul>
                </div>
              ))}
              <CopyButton
                value={[
                  `Discount suggestions:\n${generated.discounts.join("\n")}`,
                  `Festival offers:\n${generated.festivalOffers.join("\n")}`,
                  `Bundle offers:\n${generated.bundleOffers.join("\n")}`,
                ].join("\n\n")}
              />
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="offerName">Offer name</Label>
          <Input
            id="offerName"
            name="name"
            placeholder="Cold Coffee + Burger combo"
            defaultValue={defaultName}
            disabled={readOnly}
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="offerCode">Promo code</Label>
            <Input
              id="offerCode"
              name="offerCode"
              placeholder="SPRING20"
              className="uppercase placeholder:normal-case"
              maxLength={20}
              disabled={readOnly}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="discountPercent">Discount %</Label>
            <Input
              id="discountPercent"
              name="discountPercent"
              type="number"
              min="1"
              max="99"
              placeholder="15"
              disabled={readOnly}
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Primary channel</Label>
          <FormSelect
            name="channel"
            options={CAMPAIGN_CHANNELS}
            defaultValue="Instagram"
            disabled={readOnly}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="offerStart">Start date</Label>
            <Input id="offerStart" name="startDate" type="date" disabled={readOnly} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="offerEnd">End date</Label>
            <Input id="offerEnd" name="endDate" type="date" disabled={readOnly} />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="offerDescription">Description</Label>
          <Textarea
            id="offerDescription"
            name="description"
            placeholder={`Mention the offer details, what is included and any conditions.`}
            rows={3}
            disabled={readOnly}
          />
          <p className="text-[10.5px] text-muted-foreground">
            Example goal: {CONTENT_GOALS[1].toLowerCase()} this month.
          </p>
        </div>

        <Button type="submit" loading={pending} disabled={readOnly} className="w-full">
          <Tag />
          Publish offer
        </Button>
        <p className="text-center text-[10.5px] leading-relaxed text-muted-foreground">
          Offers are saved as scheduled campaigns so you can track them in your planner.
        </p>
      </form>
    </div>
  );
}

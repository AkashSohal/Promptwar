import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lightbulb, Tag } from "lucide-react";

import { EmptyState } from "@/components/dashboard/empty-state";
import { OfferCard } from "@/components/dashboard/offer-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { OfferForm } from "@/components/forms/offer-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getAppContext, getOffers } from "@/lib/queries";

export const metadata: Metadata = { title: "Offers & Discounts" };

export default async function OffersPage({
  searchParams,
}: {
  searchParams: Promise<{ name?: string }>;
}) {
  const [ctx, params] = await Promise.all([getAppContext(), searchParams]);
  const offers = await getOffers(ctx);

  const activeOffers = offers.filter((offer) => offer.status === "active").length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Offers & discounts"
        title="Create offers people actually use"
        description="Simple, well-timed promotions are one of the fastest ways to bring customers back. Every offer is tracked as a campaign."
        actions={
          <>
            <Badge variant="default" className="h-7">
              <Tag className="h-3.5 w-3.5" />
              {offers.length} offers
            </Badge>
            {activeOffers > 0 && (
              <Badge variant="success" className="h-7">
                {activeOffers} active
              </Badge>
            )}
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1.55fr_1fr]">
        <div className="min-w-0 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Your offers
            </p>
            <span className="text-[11px] text-muted-foreground">
              Tracked in campaign planner
            </span>
          </div>

          {offers.length === 0 ? (
            <div className="rounded-2xl border border-border/70 bg-white p-5 shadow-soft">
              <EmptyState
                icon={Tag}
                title="No offers yet"
                description="Create a promo code and discount to give your audience a reason to visit this week."
              />
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {offers.map((offer) => (
                <OfferCard key={offer.id} offer={offer} readOnly={ctx.demo} />
              ))}
            </div>
          )}

          <div className="rounded-2xl border border-border/70 bg-white p-5 shadow-soft">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-amber-500" />
              <h3 className="font-display text-sm font-bold text-foreground">Offer playbook</h3>
            </div>
            <ul className="mt-3 space-y-2.5 text-[12px] leading-relaxed text-muted-foreground">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/40" />
                Keep discounts between 10–20% for healthy margins.
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/40" />
                Always include an end date — urgency drives action.
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/40" />
                Promote each offer on at least two channels for better reach.
              </li>
            </ul>
            <Button asChild variant="ghost" size="sm" className="mt-3 px-0 text-primary hover:bg-transparent">
              <Link href="/recommendations">
                See AI offer ideas
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>

        <OfferForm
          readOnly={ctx.demo}
          defaultName={params.name}
          defaultProductName={ctx.products[0]?.name}
          defaultProductPrice={ctx.products[0]?.price}
        />
      </div>
    </div>
  );
}

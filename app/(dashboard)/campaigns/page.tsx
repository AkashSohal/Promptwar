import type { Metadata } from "next";
import Link from "next/link";
import { CalendarRange, Megaphone, Plus, Sparkles } from "lucide-react";

import { CampaignCard } from "@/components/dashboard/campaign-card";
import { EmptyState } from "@/components/dashboard/empty-state";
import { PageHeader } from "@/components/dashboard/page-header";
import { CampaignForm } from "@/components/forms/campaign-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getAppContext, getCampaigns } from "@/lib/queries";

export const metadata: Metadata = { title: "Campaign Planner" };

export default async function CampaignsPage({
  searchParams,
}: {
  searchParams: Promise<{ name?: string; channel?: string }>;
}) {
  const [ctx, params] = await Promise.all([getAppContext(), searchParams]);
  const campaigns = await getCampaigns(ctx);

  const activeCount = campaigns.filter((campaign) => campaign.status === "active").length;
  const scheduledCount = campaigns.filter((campaign) => campaign.status === "scheduled").length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Campaign planner"
        title="Plan campaigns that stay on track"
        description="Build promotions around your goals, channels and budget — then track every one from draft to completed."
        actions={
          <>
            <Badge variant="success" className="h-7">
              {activeCount} active
            </Badge>
            <Badge variant="indigo" className="h-7">
              {scheduledCount} scheduled
            </Badge>
            <Button asChild variant="outline">
              <Link href="/studio">
                <Sparkles />
                Create content
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1.55fr_1fr]">
        <div className="min-w-0 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              All campaigns
            </p>
            <span className="text-[11px] text-muted-foreground">{campaigns.length} total</span>
          </div>

          {campaigns.length === 0 ? (
            <div className="rounded-2xl border border-border/70 bg-white p-5 shadow-soft">
              <EmptyState
                icon={Megaphone}
                title="Your planner is empty"
                description="Create your first campaign using the planner form. MarketMate will help you shape the content and offers around it."
                action={
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <Plus className="h-3.5 w-3.5" />
                    Use the form to get started
                  </span>
                }
              />
            </div>
          ) : (
            <div className="space-y-4">
              {campaigns.map((campaign) => (
                <CampaignCard key={campaign.id} campaign={campaign} readOnly={ctx.demo} />
              ))}
            </div>
          )}

          <div className="flex items-start gap-2.5 rounded-2xl border border-primary/15 bg-primary-soft/40 p-4 text-xs leading-relaxed text-muted-foreground">
            <CalendarRange className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p>
              Tip: campaigns with a clear start and end date perform better because your audience
              understands the urgency. Add dates whenever you can.
            </p>
          </div>
        </div>

        <CampaignForm
          readOnly={ctx.demo}
          defaultName={params.name ?? (ctx.products[0] ? `${ctx.products[0].name} Campaign` : undefined)}
          defaultProduct={ctx.products[0]?.name}
          defaultChannel={params.channel}
          defaultAudience={ctx.business?.target_audience}
        />
      </div>
    </div>
  );
}

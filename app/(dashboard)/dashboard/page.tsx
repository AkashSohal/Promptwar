import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Heart,
  Lightbulb,
  Megaphone,
  Plus,
  Sparkles,
  Users,
  Wand2,
} from "lucide-react";

import { EmptyState } from "@/components/dashboard/empty-state";
import { PageHeader } from "@/components/dashboard/page-header";
import { PerformanceChart } from "@/components/dashboard/performance-chart";
import { RecentCampaigns } from "@/components/dashboard/recent-campaigns";
import { StatCard } from "@/components/dashboard/stat-card";
import { SuggestionCard } from "@/components/dashboard/suggestion-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAppContext, getOverviewData } from "@/lib/queries";
import { formatCompact } from "@/lib/utils";

export const metadata: Metadata = { title: "Overview" };

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function SetupCard({ businessName }: { businessName: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-primary/15 bg-white shadow-card">
      <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
        <div className="bg-gradient-to-br from-primary-soft via-white to-indigo-50/70 p-7 sm:p-9">
          <Badge variant="default">
            <Sparkles className="h-3 w-3" />
            One step to unlock everything
          </Badge>
          <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Let&apos;s set up your marketing engine
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            Add a few details about {businessName}, your audience and your products. MarketMate
            uses them to tailor every piece of content, campaign and recommendation.
          </p>

          <ul className="mt-6 space-y-2.5 text-sm text-foreground">
            {[
              "Personalized AI content in your brand voice",
              "Campaign ideas built around your category",
              "Insights that make sense for your audience",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <Button asChild size="lg" className="mt-7">
            <Link href="/business">
              Complete business profile
              <ArrowRight />
            </Link>
          </Button>
        </div>

        <div className="relative hidden items-center justify-center bg-slate-50/60 p-8 lg:flex">
          <div className="w-full max-w-[240px] space-y-3">
            {[
              { icon: Wand2, label: "AI content ready", value: "12 posts" },
              { icon: BarChart3, label: "Estimated reach", value: "48.2K" },
              { icon: Lightbulb, label: "Recommendations", value: "5 actions" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-border/70 bg-white p-3 shadow-soft"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <item.icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] text-muted-foreground">{item.label}</p>
                  <p className="font-display text-sm font-bold text-foreground">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function DashboardPage() {
  const ctx = await getAppContext();
  const data = await getOverviewData(ctx);

  if (!ctx.business) {
    return (
      <div className="space-y-6">
        <PageHeader
          eyebrow="Overview"
          title={`${greeting()}${ctx.user ? `, ${ctx.user.name.split(" ")[0]}` : ""}`}
          description="Your workspace is ready. Add your business details to unlock personalized marketing."
        />
        <SetupCard businessName="your business" />
      </div>
    );
  }

  const firstName = ctx.user?.name.split(" ")[0] ?? "there";
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={today}
        title={`${greeting()}, ${firstName}`}
        description={`Here is how ${ctx.business.name} is performing. Your AI partner has a few ideas to keep the momentum going.`}
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/studio">
                <Sparkles />
                Generate content
              </Link>
            </Button>
            <Button asChild>
              <Link href="/campaigns">
                <Plus />
                New campaign
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total campaigns"
          value={String(data.totalCampaigns)}
          hint={`${data.activeCampaigns} active right now`}
          icon={Megaphone}
          accent="violet"
        />
        <StatCard
          label="Estimated reach"
          value={formatCompact(data.estimatedReach)}
          hint="Across all tracked campaigns"
          trend={data.reachTrend}
          icon={Users}
          accent="indigo"
        />
        <StatCard
          label="Engagement rate"
          value={`${data.engagementRate}%`}
          hint="Engagements per impression"
          trend={data.engagementTrend}
          icon={Heart}
          accent="rose"
        />
        <StatCard
          label="Content generated"
          value={String(data.contentGenerated)}
          hint={`${data.contentThisWeek} created this week`}
          icon={Sparkles}
          accent="amber"
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card className="flex flex-col xl:col-span-2">
          <CardHeader className="flex-row items-start justify-between gap-4">
            <div>
              <CardTitle>Marketing performance</CardTitle>
              <CardDescription>Reach and engagement over the last 30 days.</CardDescription>
            </div>
            <div className="hidden items-center gap-4 text-[11px] font-medium text-muted-foreground sm:flex">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-violet-500" />
                Reach
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                Engagement
              </span>
            </div>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col">
            {data.performance.length === 0 ? (
              <EmptyState
                icon={BarChart3}
                title="Your chart is warming up"
                description="Performance data appears here once your campaigns start collecting impressions."
                action={
                  <Button asChild size="sm" variant="outline">
                    <Link href="/campaigns">Create a campaign</Link>
                  </Button>
                }
                className="my-2"
              />
            ) : (
              <PerformanceChart data={data.performance} />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg brand-gradient text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                AI recommendations
              </CardTitle>
              <Badge variant="default">{data.suggestions.length}</Badge>
            </div>
            <CardDescription>Prioritized actions for this week.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {data.suggestions.slice(0, 3).map((suggestion) => (
              <SuggestionCard key={suggestion.id} suggestion={suggestion} />
            ))}
            <Button asChild variant="ghost" size="sm" className="w-full text-primary">
              <Link href="/recommendations">
                View all recommendations
                <ArrowRight />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <RecentCampaigns campaigns={data.recentCampaigns} />

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Conversions attributed",
            value: data.conversions.toLocaleString("en-US"),
            hint: "Lifetime, all campaigns",
            icon: BarChart3,
          },
          {
            label: "Active campaigns",
            value: String(data.activeCampaigns),
            hint: "Running right now",
            icon: Megaphone,
          },
          {
            label: "Content this week",
            value: String(data.contentThisWeek),
            hint: "Generated with AI",
            icon: Sparkles,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-3.5 rounded-2xl border border-border/70 bg-white p-4 shadow-soft"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <item.icon className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] text-muted-foreground">{item.label}</p>
              <p className="font-display text-lg font-bold text-foreground">{item.value}</p>
              <p className="text-[10px] text-muted-foreground/80">{item.hint}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

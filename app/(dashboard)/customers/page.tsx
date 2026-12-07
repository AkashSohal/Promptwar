import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles, TrendingUp, Users, Wand2 } from "lucide-react";

import { AudienceDonut } from "@/components/dashboard/audience-chart";
import { EmptyState } from "@/components/dashboard/empty-state";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAppContext, getCustomerInsights } from "@/lib/queries";

export const metadata: Metadata = { title: "Customer Insights" };

export default async function CustomersPage() {
  const ctx = await getAppContext();
  const insights = await getCustomerInsights(ctx);

  if (!ctx.business) {
    return (
      <div className="space-y-6">
        <PageHeader
          eyebrow="Customer insights"
          title="Know exactly who you are talking to"
          description="Add your business profile to generate audience segments tailored to your category."
        />
        <EmptyState
          icon={Users}
          title="No audience insights yet"
          description="Complete your business profile and MarketMate will map your most valuable customer segments."
          action={
            <Button asChild>
              <Link href="/business">
                Set up profile
                <ArrowRight />
              </Link>
            </Button>
          }
        />
      </div>
    );
  }

  const topSegment = [...insights].sort((a, b) => b.share - a.share)[0];
  const fastestGrowing = [...insights].sort((a, b) => b.growth - a.growth)[0];
  const topChannel = [...insights].sort((a, b) => b.share - a.share)[0]?.channel ?? "Instagram";
  const totalReach = insights.reduce((sum, segment) => sum + segment.share, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Customer insights"
        title="Know exactly who you are talking to"
        description={`Audience intelligence for ${ctx.business.name}, based on your category, target audience and engagement patterns.`}
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/offers">
                Create an offer
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild>
              <Link href="/studio">
                <Wand2 />
                Write for this audience
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Core audience segments"
          value={String(insights.length)}
          hint={`${totalReach}% of your audience mapped`}
          icon={Users}
          accent="indigo"
        />
        <StatCard
          label="Largest segment"
          value={`${topSegment?.share ?? 0}%`}
          hint={topSegment?.segment}
          icon={Users}
          accent="violet"
        />
        <StatCard
          label="Fastest growing"
          value={`+${fastestGrowing?.growth ?? 0}%`}
          hint={fastestGrowing?.segment}
          trend={fastestGrowing?.growth}
          icon={TrendingUp}
          accent="emerald"
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Audience mix</CardTitle>
            <CardDescription>Where your attention is concentrated.</CardDescription>
          </CardHeader>
          <CardContent>
            <AudienceDonut data={insights} />
          </CardContent>
        </Card>

        <div className="relative overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-br from-primary-soft via-white to-indigo-50/60 p-6 shadow-soft">
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/[0.06]" />
          <span className="flex h-10 w-10 items-center justify-center rounded-xl brand-gradient text-white shadow-glow">
            <Sparkles className="h-4 w-4" />
          </span>
          <h3 className="mt-4 font-display text-lg font-bold text-foreground">Your ideal customer</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {ctx.business.target_audience || "Your target audience"} — people who value what you
            offer and are most likely to become regulars.
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            <Badge variant="default">Top channel: {topChannel}</Badge>
            <Badge variant="outline">{ctx.business.category}</Badge>
            <Badge variant="outline">{ctx.business.price_range}</Badge>
          </div>
          <div className="mt-5 space-y-2.5 border-t border-primary/10 pt-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              How to reach them
            </p>
            <ul className="space-y-2 text-[12px] leading-relaxed text-muted-foreground">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
                Lead with the benefit, not the discount.
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
                Post when they are planning their day — mornings and late afternoon.
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
                Use one clear call to action per post.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader className="flex-row items-start justify-between gap-4">
          <div>
            <CardTitle>Audience segments</CardTitle>
            <CardDescription>
              Each group behaves differently — tailor your message accordingly.
            </CardDescription>
          </div>
          <Badge variant="secondary">{ctx.demo ? "Sample insights" : "AI modeled"}</Badge>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2">
            {insights.map((segment) => (
              <div
                key={segment.segment}
                className="rounded-xl border border-border/70 bg-white p-4 transition-colors hover:border-primary/20"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[13px] font-semibold text-foreground">{segment.segment}</p>
                    <p className="text-[11px] text-muted-foreground">{segment.size}</p>
                  </div>
                  <Badge variant={segment.growth >= 15 ? "success" : "secondary"}>
                    +{segment.growth}%
                  </Badge>
                </div>
                <p className="mt-2.5 text-[11.5px] leading-relaxed text-muted-foreground">
                  {segment.behavior}
                </p>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                    <span>Audience share</span>
                    <span className="font-semibold text-foreground">{segment.share}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full brand-gradient"
                      style={{ width: `${segment.share}%` }}
                    />
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/50" />
                  Best channel: <span className="font-medium text-foreground">{segment.channel}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lightbulb, Sparkles, Target } from "lucide-react";

import { EmptyState } from "@/components/dashboard/empty-state";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getAppContext, getRecommendations } from "@/lib/queries";
import type { Suggestion } from "@/lib/types";

export const metadata: Metadata = { title: "AI Recommendations" };

const impactVariant = {
  High: "default",
  Medium: "indigo",
  Low: "slate",
} as const;

function RecommendationCard({ suggestion, index }: { suggestion: Suggestion; index: number }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border/70 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-card">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft font-display text-sm font-extrabold text-primary">
          {String(index + 1).padStart(2, "0")}
        </span>
        <Badge variant={impactVariant[suggestion.impact]}>{suggestion.impact} impact</Badge>
      </div>
      <p className="mt-3.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
        {suggestion.category}
      </p>
      <h3 className="mt-1 font-display text-[15px] font-bold leading-snug text-foreground">
        {suggestion.title}
      </h3>
      <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
        {suggestion.description}
      </p>
      <Button asChild variant="outline" size="sm" className="mt-4 w-full justify-between">
        <Link href={suggestion.href}>
          {suggestion.actionLabel}
          <ArrowUpRight />
        </Link>
      </Button>
    </div>
  );
}

export default async function RecommendationsPage() {
  const ctx = await getAppContext();
  const suggestions = await getRecommendations(ctx);

  if (!ctx.business) {
    return (
      <div className="space-y-6">
        <PageHeader
          eyebrow="AI recommendations"
          title="Your next best moves, prioritized"
          description="Complete your business profile to receive tailored recommendations."
        />
        <EmptyState
          icon={Lightbulb}
          title="Recommendations need a business profile"
          description="Tell MarketMate about your business and it will surface the highest-impact actions for this week."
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

  const top = suggestions[0];
  const highImpact = suggestions.filter((suggestion) => suggestion.impact === "High").length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="AI recommendations"
        title="Your next best moves, prioritized"
        description={`A focused action plan for ${ctx.business.name}, generated from your profile and marketing performance.`}
        actions={
          <Badge variant="default" className="h-7">
            <Sparkles className="h-3.5 w-3.5" />
            {suggestions.length} opportunities
          </Badge>
        }
      />

      {top && (
        <div className="relative overflow-hidden rounded-2xl brand-gradient p-6 text-white shadow-glow sm:p-8">
          <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:26px_26px]" />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold backdrop-blur">
                <Target className="h-3.5 w-3.5" />
                This week&apos;s focus · {highImpact} high-impact action{highImpact === 1 ? "" : "s"}
              </span>
              <h2 className="mt-3 font-display text-xl font-extrabold leading-snug sm:text-2xl">
                {top.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{top.description}</p>
            </div>
            <Button
              asChild
              size="lg"
              className="shrink-0 bg-white text-primary hover:bg-white/95"
            >
              <Link href={top.href}>
                {top.actionLabel}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {suggestions.map((suggestion, index) => (
          <RecommendationCard key={suggestion.id} suggestion={suggestion} index={index} />
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>How recommendations work</CardTitle>
          <CardDescription>
            MarketMate reviews your profile, channels and engagement to rank what will move the
            needle next.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "Understand",
                text: "Your business profile, audience and active channels set the context.",
              },
              {
                title: "Prioritize",
                text: "Actions are ranked by estimated impact and how quickly they can be done.",
              },
              {
                title: "Improve",
                text: "As you publish and track campaigns, recommendations get sharper.",
              },
            ].map((step, index) => (
              <div key={step.title} className="rounded-xl border border-border/70 bg-slate-50/50 p-4">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white text-[11px] font-bold text-primary shadow-sm">
                  {index + 1}
                </span>
                <p className="mt-2.5 text-[13px] font-semibold text-foreground">{step.title}</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, Eye, Heart, MousePointerClick } from "lucide-react";

import { AudienceDonut } from "@/components/dashboard/audience-chart";
import { CampaignPerformanceChart } from "@/components/dashboard/campaign-performance-chart";
import { ChannelChart } from "@/components/dashboard/channel-chart";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { demoAnalyticsView } from "@/lib/demo-data";
import { getAnalyticsData, getAppContext, getCampaigns, getCustomerInsights } from "@/lib/queries";
import { formatCompact } from "@/lib/utils";

export const metadata: Metadata = { title: "Analytics" };

export default async function AnalyticsPage() {
  const ctx = await getAppContext();
  const [data, campaigns, audienceSegments] = await Promise.all([
    getAnalyticsData(ctx),
    getCampaigns(ctx),
    getCustomerInsights(ctx),
  ]);
  const hasRealData = !ctx.demo && data.totals.reach > 0;
  const campaignChartData = data.campaigns.length
    ? data.campaigns
    : campaigns.length
      ? campaigns.map((campaign, index) => {
          const reach = 2400 + index * 650;
          return {
            id: campaign.id,
            name: campaign.name,
            channel: campaign.channel,
            status: campaign.status,
            reach,
            impressions: Math.round(reach * 1.35),
            engagement: Math.round(reach * 0.07),
            conversions: Math.round(reach * 0.025),
          };
        })
      : demoAnalyticsView.campaigns;
  const platformData = data.channels.length
    ? data.channels
    : (ctx.business?.platforms ?? []).map((channel, index) => ({
        channel,
        reach: 1800 + index * 500,
        engagement: 110 + index * 35,
      }));
  const chartPlatforms = platformData.length ? platformData : demoAnalyticsView.channels;
  const sampleTotals = demoAnalyticsView.totals;
  const displayedTotals = hasRealData ? data.totals : sampleTotals;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Analytics"
        title="Numbers that tell a clear story"
        description="Reach, engagement and conversions across every channel — no jargon, no vanity metrics."
        actions={
          <>
            <Badge variant="secondary" className="h-7">
              {hasRealData ? "Last 30 days" : "Sample analytics"}
            </Badge>
            <Button asChild variant="outline">
              <Link href="/campaigns">Manage campaigns</Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total campaigns"
          value={formatCompact(campaigns.length)}
          hint={ctx.demo
            ? "Sample campaign records"
            : `${campaigns.filter((campaign) => campaign.status === "active").length} active`}
          icon={BarChart3}
          accent="indigo"
        />
        <StatCard
          label="Estimated reach"
          value={formatCompact(displayedTotals.reach)}
          hint={hasRealData ? "Unique people reached" : "Sample estimate; no live analytics yet"}
          icon={Eye}
          accent="violet"
        />
        <StatCard
          label="Engagement rate"
          value={`${displayedTotals.engagementRate}%`}
          hint={hasRealData ? `${formatCompact(displayedTotals.engagement)} total engagements` : "Sample estimate"}
          icon={Heart}
          accent="rose"
        />
        <StatCard
          label="Total clicks"
          value={formatCompact(displayedTotals.clicks)}
          hint={hasRealData ? `${displayedTotals.clickRate}% click-through rate` : "Sample estimate; no live analytics yet"}
          icon={MousePointerClick}
          accent="emerald"
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
            <Card className="flex flex-col xl:col-span-2">
              <CardHeader className="flex-row items-start justify-between gap-4">
                <div>
                  <CardTitle>Campaign performance</CardTitle>
                  <CardDescription>Compare estimated reach and engagements by campaign.</CardDescription>
                </div>
                {!hasRealData && <Badge variant="warning">Sample data</Badge>}
              </CardHeader>
              <CardContent className="flex flex-1 flex-col">
                <CampaignPerformanceChart data={campaignChartData} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Platform engagement</CardTitle>
                <CardDescription>Engagements by platform.</CardDescription>
                {!hasRealData && <Badge variant="warning">Sample data</Badge>}
              </CardHeader>
              <CardContent>
                <ChannelChart data={chartPlatforms} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Audience distribution</CardTitle>
                <CardDescription>Estimated audience groups based on your business category and products.</CardDescription>
                <Badge variant="warning">Sample estimates</Badge>
              </CardHeader>
              <CardContent>
                <AudienceDonut data={audienceSegments} />
              </CardContent>
            </Card>
          </div>

      <Card>
        <CardHeader className="flex-row items-start justify-between gap-4">
          <div>
            <CardTitle>Campaign performance details</CardTitle>
            <CardDescription>
              {hasRealData ? "Results from your tracked campaigns." : "Illustrative figures; real campaign analytics are not connected yet."}
            </CardDescription>
          </div>
          <Badge variant={hasRealData ? "secondary" : "warning"}>
            {hasRealData ? `${campaignChartData.length} campaigns` : "Sample data"}
          </Badge>
        </CardHeader>
        <CardContent className="px-0 pb-0 sm:px-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-y border-border/70 bg-slate-50/70 text-[10px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-2.5 font-semibold sm:px-6">Campaign</th>
                  <th className="px-3 py-2.5 font-semibold">Status</th>
                  <th className="px-3 py-2.5 text-right font-semibold">Reach</th>
                  <th className="px-3 py-2.5 text-right font-semibold">Impressions</th>
                  <th className="px-3 py-2.5 text-right font-semibold">Engagement</th>
                  <th className="px-5 py-2.5 text-right font-semibold sm:px-6">Conversions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {campaignChartData.map((campaign) => (
                  <tr key={campaign.id} className="transition-colors hover:bg-primary-soft/30">
                    <td className="px-5 py-3 sm:px-6">
                      <p className="max-w-[240px] truncate text-[13px] font-semibold text-foreground">
                        {campaign.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">{campaign.channel}</p>
                    </td>
                    <td className="px-3 py-3"><StatusBadge status={campaign.status} /></td>
                    <td className="px-3 py-3 text-right text-[12px] font-medium text-foreground">
                      {formatCompact(campaign.reach)}
                    </td>
                    <td className="px-3 py-3 text-right text-[12px] text-muted-foreground">
                      {formatCompact(campaign.impressions)}
                    </td>
                    <td className="px-3 py-3 text-right text-[12px] text-muted-foreground">
                      {formatCompact(campaign.engagement)}
                    </td>
                    <td className="px-5 py-3 text-right text-[12px] font-semibold text-foreground sm:px-6">
                      {formatCompact(campaign.conversions)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

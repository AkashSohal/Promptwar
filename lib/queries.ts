import { cache } from "react";

import { generateCustomerInsights, generateSuggestions } from "@/lib/ai";
import {
  DEMO_USER,
  demoAnalyticsView,
  demoBusiness,
  demoCampaigns,
  demoContent,
  demoProducts,
  getDemoOverview,
} from "@/lib/demo-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import type {
  AnalyticsData,
  AppContext,
  Business,
  Campaign,
  CustomerInsight,
  GeneratedContent,
  OverviewData,
  PerformancePoint,
  Product,
} from "@/lib/types";

type AnalyticRow = {
  campaign_id: string;
  date: string;
  reach: number;
  impressions: number;
  clicks: number;
  engagements: number;
  conversions: number;
};

function daysAgoIso(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
}

function formatDay(iso: string) {
  const date = new Date(`${iso}T12:00:00`);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function percentChange(current: number, previous: number) {
  if (!previous) return current > 0 ? 100 : 0;
  return Number((((current - previous) / previous) * 100).toFixed(1));
}

export const getAppContext = cache(async (): Promise<AppContext> => {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      demo: true,
      user: DEMO_USER,
      business: demoBusiness,
      products: demoProducts,
    };
  }

  const supabase = await createClient();
  if (!supabase) {
    return {
      configured: false,
      demo: true,
      user: DEMO_USER,
      business: demoBusiness,
      products: demoProducts,
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { configured: true, demo: false, user: null, business: null, products: [] };
  }

  const [{ data: profile }, { data: businessRow }] = await Promise.all([
    supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
    supabase.from("businesses").select("*").eq("user_id", user.id).maybeSingle(),
  ]);

  let products: Product[] = [];
  if (businessRow) {
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("business_id", businessRow.id)
      .order("created_at", { ascending: true });
    products = (data ?? []) as Product[];
  }

  const metadataName =
    typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : null;

  return {
    configured: true,
    demo: false,
    user: {
      id: user.id,
      email: user.email ?? "",
      name: profile?.full_name || metadataName || user.email?.split("@")[0] || "there",
    },
    business: (businessRow as Business | null) ?? null,
    products,
  };
});

function emptyOverview(suggestions = generateSuggestions(null, [])): OverviewData {
  return {
    totalCampaigns: 0,
    activeCampaigns: 0,
    estimatedReach: 0,
    engagementRate: 0,
    contentGenerated: 0,
    conversions: 0,
    reachTrend: 0,
    engagementTrend: 0,
    recentCampaigns: [],
    performance: [],
    suggestions,
    contentThisWeek: 0,
  };
}

export async function getOverviewData(ctx: AppContext): Promise<OverviewData> {
  if (ctx.demo) return getDemoOverview();
  if (!ctx.business || !ctx.user) return emptyOverview();

  const supabase = await createClient();
  if (!supabase) return getDemoOverview();

  const uid = ctx.user.id;
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);

  const [campaignsResult, analyticsResult, contentResult, weeklyContentResult] = await Promise.all([
    supabase
      .from("campaigns")
      .select("*")
      .eq("user_id", uid)
      .order("created_at", { ascending: false }),
    supabase
      .from("campaign_analytics")
      .select("date,reach,impressions,engagements,conversions")
      .eq("user_id", uid)
      .order("date", { ascending: true }),
    supabase.from("generated_content").select("id", { count: "exact", head: true }).eq("user_id", uid),
    supabase
      .from("generated_content")
      .select("id", { count: "exact", head: true })
      .eq("user_id", uid)
      .gte("created_at", weekAgo.toISOString()),
  ]);

  const campaigns = ((campaignsResult.data ?? []) as Campaign[]) ?? [];
  const rows = (analyticsResult.data ?? []) as Omit<AnalyticRow, "campaign_id" | "clicks">[];

  const totals = rows.reduce(
    (acc, row) => {
      acc.reach += row.reach;
      acc.impressions += row.impressions;
      acc.engagements += row.engagements;
      acc.conversions += row.conversions;
      return acc;
    },
    { reach: 0, impressions: 0, engagements: 0, conversions: 0 },
  );

  const byDate = new Map<string, PerformancePoint>();
  rows.forEach((row) => {
    const existing = byDate.get(row.date) ?? { date: row.date, reach: 0, engagement: 0 };
    existing.reach += row.reach;
    existing.engagement += row.engagements;
    byDate.set(row.date, existing);
  });

  const performance = Array.from(byDate.values())
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-30)
    .map((point) => ({ ...point, date: formatDay(point.date) }));

  const now = Date.now();
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  let recentReach = 0;
  let previousReach = 0;
  let recentEngagement = 0;
  let previousEngagement = 0;

  rows.forEach((row) => {
    const time = new Date(`${row.date}T12:00:00`).getTime();
    if (now - time <= sevenDaysMs) {
      recentReach += row.reach;
      recentEngagement += row.engagements;
    } else if (now - time <= sevenDaysMs * 2) {
      previousReach += row.reach;
      previousEngagement += row.engagements;
    }
  });

  const engagementRate =
    totals.impressions > 0 ? Number(((totals.engagements / totals.impressions) * 100).toFixed(1)) : 0;

  return {
    totalCampaigns: campaigns.length,
    activeCampaigns: campaigns.filter((campaign) => campaign.status === "active").length,
    estimatedReach: totals.reach,
    engagementRate,
    contentGenerated: contentResult.count ?? 0,
    conversions: totals.conversions,
    reachTrend: percentChange(recentReach, previousReach),
    engagementTrend: percentChange(recentEngagement, previousEngagement),
    recentCampaigns: campaigns.slice(0, 5),
    performance,
    suggestions: generateSuggestions(ctx.business, campaigns, {
      reach: totals.reach,
      engagementRate,
      conversions: totals.conversions,
    }),
    contentThisWeek: weeklyContentResult.count ?? 0,
  };
}

export async function getCampaigns(ctx: AppContext): Promise<Campaign[]> {
  if (ctx.demo) return demoCampaigns;
  if (!ctx.user) return [];

  const supabase = await createClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("campaigns")
    .select("*")
    .eq("user_id", ctx.user.id)
    .order("created_at", { ascending: false });

  return ((data ?? []) as Campaign[]) ?? [];
}

export async function getOffers(ctx: AppContext): Promise<Campaign[]> {
  const campaigns = await getCampaigns(ctx);
  return campaigns.filter((campaign) => Boolean(campaign.offer_code));
}

export async function getContentHistory(ctx: AppContext, limit = 12): Promise<GeneratedContent[]> {
  if (ctx.demo) return demoContent;
  if (!ctx.user) return [];

  const supabase = await createClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("generated_content")
    .select("*")
    .eq("user_id", ctx.user.id)
    .order("created_at", { ascending: false })
    .limit(limit);

  return ((data ?? []) as GeneratedContent[]) ?? [];
}

export async function getCustomerInsights(ctx: AppContext): Promise<CustomerInsight[]> {
  return generateCustomerInsights(ctx.business, ctx.products);
}

export async function getRecommendations(ctx: AppContext) {
  if (ctx.demo) {
    const overview = getDemoOverview();
    return generateSuggestions(ctx.business, demoCampaigns, {
      reach: overview.estimatedReach,
      engagementRate: overview.engagementRate,
      conversions: overview.conversions,
    });
  }

  const overview = await getOverviewData(ctx);
  return overview.suggestions;
}

export async function getAnalyticsData(ctx: AppContext): Promise<AnalyticsData> {
  if (ctx.demo) return demoAnalyticsView;

  const empty: AnalyticsData = {
    totals: {
      reach: 0,
      impressions: 0,
      clicks: 0,
      engagement: 0,
      conversions: 0,
      engagementRate: 0,
      clickRate: 0,
      conversionRate: 0,
    },
    series: [],
    channels: [],
    campaigns: [],
  };

  if (!ctx.user) return empty;

  const supabase = await createClient();
  if (!supabase) return empty;

  const [campaignsResult, analyticsResult] = await Promise.all([
    supabase
      .from("campaigns")
      .select("id,name,channel,status")
      .eq("user_id", ctx.user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("campaign_analytics")
      .select("campaign_id,date,reach,impressions,clicks,engagements,conversions")
      .eq("user_id", ctx.user.id)
      .gte("date", daysAgoIso(59))
      .order("date", { ascending: true }),
  ]);

  const campaignRows = (campaignsResult.data ?? []) as Pick<
    Campaign,
    "id" | "name" | "channel" | "status"
  >[];
  const analyticsRows = (analyticsResult.data ?? []) as AnalyticRow[];

  const campaignMap = new Map(campaignRows.map((campaign) => [campaign.id, campaign]));

  const byDate = new Map<string, PerformancePoint>();
  const byChannel = new Map<string, { reach: number; engagement: number }>();
  const byCampaign = new Map<
    string,
    { reach: number; impressions: number; engagement: number; conversions: number }
  >();

  analyticsRows.forEach((row) => {
    const existingDate = byDate.get(row.date) ?? { date: row.date, reach: 0, engagement: 0 };
    existingDate.reach += row.reach;
    existingDate.engagement += row.engagements;
    byDate.set(row.date, existingDate);

    const campaign = campaignMap.get(row.campaign_id);
    const channel = campaign?.channel ?? "Other";
    const existingChannel = byChannel.get(channel) ?? { reach: 0, engagement: 0 };
    existingChannel.reach += row.reach;
    existingChannel.engagement += row.engagements;
    byChannel.set(channel, existingChannel);

    const existingCampaign = byCampaign.get(row.campaign_id) ?? {
      reach: 0,
      impressions: 0,
      engagement: 0,
      conversions: 0,
    };
    existingCampaign.reach += row.reach;
    existingCampaign.impressions += row.impressions;
    existingCampaign.engagement += row.engagements;
    existingCampaign.conversions += row.conversions;
    byCampaign.set(row.campaign_id, existingCampaign);
  });

  const totals = analyticsRows.reduce(
    (acc, row) => {
      acc.reach += row.reach;
      acc.impressions += row.impressions;
      acc.clicks += row.clicks;
      acc.engagement += row.engagements;
      acc.conversions += row.conversions;
      return acc;
    },
    { reach: 0, impressions: 0, clicks: 0, engagement: 0, conversions: 0 },
  );

  return {
    totals: {
      ...totals,
      engagementRate:
        totals.impressions > 0 ? Number(((totals.engagement / totals.impressions) * 100).toFixed(1)) : 0,
      clickRate: totals.reach > 0 ? Number(((totals.clicks / totals.reach) * 100).toFixed(1)) : 0,
      conversionRate: totals.clicks > 0 ? Number(((totals.conversions / totals.clicks) * 100).toFixed(1)) : 0,
    },
    series: Array.from(byDate.values())
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-30)
      .map((point) => ({ ...point, date: formatDay(point.date) })),
    channels: Array.from(byChannel.entries())
      .map(([channel, values]) => ({ channel, ...values }))
      .sort((a, b) => b.engagement - a.engagement),
    campaigns: Array.from(byCampaign.entries())
      .map(([campaignId, values]) => {
        const campaign = campaignMap.get(campaignId);
        return {
          id: campaignId,
          name: campaign?.name ?? "Campaign",
          channel: campaign?.channel ?? "Other",
          status: campaign?.status ?? "active",
          reach: values.reach,
          impressions: values.impressions,
          engagement: values.engagement,
          conversions: values.conversions,
        };
      })
      .sort((a, b) => b.reach - a.reach),
  };
}

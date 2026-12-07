export type Profile = {
  id: string;
  full_name: string | null;
  email: string | null;
  created_at: string;
};

export type Business = {
  id: string;
  user_id: string;
  name: string;
  category: string;
  description: string;
  location: string;
  target_audience: string;
  price_range: string;
  platforms: string[];
  created_at: string;
  updated_at: string;
};

export type Product = {
  id: string;
  business_id: string;
  user_id: string;
  name: string;
  description: string | null;
  price: number | null;
  created_at: string;
};

export type CampaignStatus = "draft" | "scheduled" | "active" | "completed" | "paused";

export type Campaign = {
  id: string;
  business_id: string;
  user_id: string;
  name: string;
  objective: string;
  channel: string;
  status: CampaignStatus;
  budget: number;
  start_date: string | null;
  end_date: string | null;
  description: string | null;
  offer_code: string | null;
  discount_percent: number | null;
  created_at: string;
};

export type GeneratedContent = {
  id: string;
  business_id: string;
  user_id: string;
  campaign_id: string | null;
  platform: string;
  format: string;
  tone: string;
  goal: string;
  topic: string;
  body: string;
  created_at: string;
};

export type CampaignAnalytic = {
  id: string;
  business_id: string;
  user_id: string;
  campaign_id: string;
  date: string;
  reach: number;
  impressions: number;
  clicks: number;
  engagements: number;
  conversions: number;
};

export type OverviewData = {
  totalCampaigns: number;
  activeCampaigns: number;
  estimatedReach: number;
  engagementRate: number;
  contentGenerated: number;
  conversions: number;
  reachTrend: number;
  engagementTrend: number;
  recentCampaigns: Campaign[];
  performance: { date: string; reach: number; engagement: number }[];
  suggestions: Suggestion[];
  contentThisWeek: number;
};

export type Suggestion = {
  id: string;
  title: string;
  description: string;
  impact: "High" | "Medium" | "Low";
  category: string;
  actionLabel: string;
  href: string;
};

export type CustomerInsight = {
  segment: string;
  size: string;
  share: number;
  behavior: string;
  channel: string;
  growth: number;
};

export type AppContext = {
  configured: boolean;
  demo: boolean;
  user: { id: string; email: string; name: string } | null;
  business: Business | null;
  products: Product[];
};

export type PerformancePoint = {
  date: string;
  reach: number;
  engagement: number;
};

export type CampaignPerformanceRow = {
  id: string;
  name: string;
  channel: string;
  status: CampaignStatus;
  reach: number;
  impressions: number;
  engagement: number;
  conversions: number;
};

export type ChannelPerformance = {
  channel: string;
  reach: number;
  engagement: number;
};

export type AnalyticsData = {
  totals: {
    reach: number;
    impressions: number;
    clicks: number;
    engagement: number;
    conversions: number;
    engagementRate: number;
    clickRate: number;
    conversionRate: number;
  };
  series: PerformancePoint[];
  channels: ChannelPerformance[];
  campaigns: CampaignPerformanceRow[];
};

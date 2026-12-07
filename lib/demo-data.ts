import type {
  AnalyticsData,
  Business,
  Campaign,
  CampaignAnalytic,
  CustomerInsight,
  GeneratedContent,
  OverviewData,
  Product,
  Suggestion,
} from "@/lib/types";

function isoDate(daysAgo: number) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().slice(0, 10);
}

function label(daysAgo: number) {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export const DEMO_USER = {
  id: "demo-user",
  email: "owner@freshbite.demo",
  name: "FreshBite Owner",
};

export const DEMO_BUSINESS_ID = "5a1f0b9e-0000-4000-8000-000000000001";

export const demoBusiness: Business = {
  id: DEMO_BUSINESS_ID,
  user_id: DEMO_USER.id,
  name: "FreshBite Cafe",
  category: "Cafe & Bakery",
  description:
    "A friendly neighborhood cafe serving fresh cold coffee, burgers, pizza and sandwiches for students, workers and local families.",
  location: "Downtown, Portland, OR",
  target_audience: "College students, working professionals, local residents and food enthusiasts",
  price_range: "Budget friendly ($)",
  platforms: ["Instagram", "TikTok", "Facebook", "Google Business"],
  created_at: isoDate(86),
  updated_at: isoDate(2),
};

export const demoProducts: Product[] = [
  {
    id: "prod-1",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Cold Coffee",
    description: "Chilled, freshly brewed coffee served over ice.",
    price: 4.5,
    created_at: isoDate(70),
  },
  {
    id: "prod-2",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Burger",
    description: "Grilled burger with fresh lettuce, tomato and house sauce.",
    price: 8,
    created_at: isoDate(68),
  },
  {
    id: "prod-3",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Pizza",
    description: "Freshly baked pizza with a choice of classic toppings.",
    price: 12,
    created_at: isoDate(50),
  },
  {
    id: "prod-4",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Sandwich",
    description: "Made-to-order sandwich with crisp vegetables and toasted bread.",
    price: 6,
    created_at: isoDate(32),
  },
];

export const demoCampaigns: Campaign[] = [
  {
    id: "camp-1",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Cold Coffee Launch",
    objective: "New product launch",
    channel: "Instagram",
    status: "active",
    budget: 450,
    start_date: isoDate(12),
    end_date: isoDate(-9),
    description:
      "Introduce FreshBite's Cold Coffee with a short Instagram reel and a limited-time lunch bundle.",
    offer_code: null,
    discount_percent: null,
    created_at: isoDate(16),
  },
  {
    id: "camp-2",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "FreshBite Burger Combo",
    objective: "Sales & conversions",
    channel: "Facebook",
    status: "active",
    budget: 600,
    start_date: isoDate(6),
    end_date: isoDate(-15),
    description:
      "Promote the Burger and Cold Coffee combo to students and nearby professionals.",
    offer_code: null,
    discount_percent: null,
    created_at: isoDate(10),
  },
  {
    id: "camp-3",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Loyalty Rewards Relaunch",
    objective: "Customer retention",
    channel: "Email",
    status: "scheduled",
    budget: 250,
    start_date: isoDate(-3),
    end_date: isoDate(-24),
    description:
      "Re-engage FreshBite regulars with a loyalty offer: every 8th Cold Coffee is on the house.",
    offer_code: null,
    discount_percent: null,
    created_at: isoDate(4),
  },
  {
    id: "camp-4",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Pizza Night Teaser",
    objective: "Brand awareness",
    channel: "TikTok",
    status: "draft",
    budget: 300,
    start_date: isoDate(-14),
    end_date: isoDate(-45),
    description:
      "Short-form teaser series featuring FreshBite's Pizza and inviting weekend orders.",
    offer_code: null,
    discount_percent: null,
    created_at: isoDate(2),
  },
  {
    id: "camp-5",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Neighborhood Lunch Week",
    objective: "Seasonal promotion",
    channel: "In-store",
    status: "completed",
    budget: 200,
    start_date: isoDate(38),
    end_date: isoDate(24),
    description:
      "10% off Burger and Sandwich combos for nearby residents. Shared on Google Business and Instagram.",
    offer_code: "NEIGHBOR10",
    discount_percent: 10,
    created_at: isoDate(42),
  },
  {
    id: "camp-6",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Student Meal Deal",
    objective: "Lead generation",
    channel: "WhatsApp",
    status: "paused",
    budget: 150,
    start_date: isoDate(22),
    end_date: isoDate(-8),
    description:
      "A discounted Burger and Cold Coffee combo for students. Paused while we test a new time slot.",
    offer_code: "STUDY15",
    discount_percent: 15,
    created_at: isoDate(26),
  },
  {
    id: "camp-7",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "FreshBite Family Pizza Deal",
    objective: "Seasonal promotion",
    channel: "Instagram",
    status: "completed",
    budget: 380,
    start_date: isoDate(58),
    end_date: isoDate(44),
    description:
      "Family-size Pizza offer promoted to local residents. Sold out during the campaign.",
    offer_code: "MOMLOVE",
    discount_percent: 12,
    created_at: isoDate(62),
  },
];

export const demoContent: GeneratedContent[] = [
  {
    id: "content-1",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    campaign_id: "camp-1",
    platform: "Instagram",
    format: "Instagram caption",
    tone: "Friendly & Warm",
    goal: "Promote a new product",
    topic: "Cold Coffee launch",
    body:
      "Beat the afternoon heat with FreshBite Cafe's Cold Coffee: freshly brewed, chilled and ready for your break.\n\nPair it with a Burger or Sandwich for an easy lunch. Stop by FreshBite Cafe today.\n\n#FreshBiteCafe #ColdCoffee #PortlandEats #SupportLocal",
    created_at: isoDate(12),
  },
  {
    id: "content-2",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    campaign_id: "camp-2",
    platform: "Facebook",
    format: "Facebook post",
    tone: "Friendly & Warm",
    goal: "Drive foot traffic",
    topic: "FreshBite Burger combo",
    body:
      "Make lunch the best part of your day with the FreshBite Burger combo.\n\nEnjoy a freshly grilled Burger with an ice-cold drink, made fresh and served fast. Bring a friend and visit FreshBite Cafe today.",
    created_at: isoDate(6),
  },
  {
    id: "content-3",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    campaign_id: "camp-3",
    platform: "Email",
    format: "Email newsletter",
    tone: "Professional",
    goal: "Re-engage past customers",
    topic: "Loyalty program relaunch",
    body:
      "Subject: Your next Cold Coffee could be on us\n\nHi there,\n\nThanks for being part of the FreshBite Cafe community. Our loyalty offer is back: enjoy your 8th Cold Coffee on us.\n\nBring a friend, try a Burger or Pizza, and stop by FreshBite Cafe this week.\n\nSee you soon,\nThe FreshBite Cafe team",
    created_at: isoDate(4),
  },
];

const engagementByDay = [0.071, 0.074, 0.069, 0.078, 0.081, 0.076, 0.084, 0.079, 0.086, 0.083, 0.089, 0.092];

export const demoPerformance = Array.from({ length: 12 }).map((_, index) => {
  const daysAgo = (11 - index) * 3;
  const reach = Math.round(18000 + index * 2150 + (index % 3) * 1250);
  const engagement = Math.round(reach * engagementByDay[index]);
  return { date: label(daysAgo), reach, engagement };
});

const DEMO_REACH = 48240;
const DEMO_ENGAGEMENT = 3758;
const DEMO_CONVERSIONS = 1284;

export const demoSuggestions: Suggestion[] = [
  {
    id: "sug-1",
    title: "Post a Cold Coffee reel on Friday afternoon",
    description:
      "Show the Cold Coffee being poured and invite students and nearby workers to try it this weekend.",
    impact: "High",
    category: "Content timing",
    actionLabel: "Create content",
    href: "/studio?format=Instagram+caption&topic=Cold+Coffee+reel",
  },
  {
    id: "sug-2",
    title: "Bundle a Burger with Cold Coffee",
    description:
      "A simple Burger and Cold Coffee combo gives lunch customers an easy-value option without discounting every menu item.",
    impact: "High",
    category: "Offers",
    actionLabel: "Create offer",
    href: "/offers?name=Burger+%2B+Cold+Coffee+Combo",
  },
  {
    id: "sug-3",
    title: "Win back regulars who have not visited in 30 days",
    description:
      "Invite lapsed customers back with a short email and a limited-time discount on Cold Coffee or Sandwiches.",
    impact: "Medium",
    category: "Retention",
    actionLabel: "Plan campaign",
    href: "/campaigns?name=We+Miss+You+Winback&channel=Email",
  },
];

export const demoInsights: CustomerInsight[] = [
  {
    segment: "Weekend brunch families",
    size: "1,240 people",
    share: 34,
    behavior: "Book tables Saturday–Sunday, respond to family-size bundles.",
    channel: "Facebook",
    growth: 18,
  },
  {
    segment: "Remote workers",
    size: "960 people",
    share: 26,
    behavior: "Visit midweek mornings, stay 2+ hours, order refills.",
    channel: "Google Business",
    growth: 12,
  },
  {
    segment: "Young professionals",
    size: "720 people",
    share: 20,
    behavior: "Follow seasonal drinks, engage with reels and stories.",
    channel: "Instagram",
    growth: 27,
  },
  {
    segment: "Students",
    size: "480 people",
    share: 13,
    behavior: "Price-sensitive, arrive after 3 PM, respond to discounts.",
    channel: "TikTok",
    growth: 9,
  },
  {
    segment: "Neighborhood regulars",
    size: "260 people",
    share: 7,
    behavior: "Visit 3+ times a week, highly responsive to loyalty perks.",
    channel: "WhatsApp",
    growth: 4,
  },
];

function createAnalytics(): CampaignAnalytic[] {
  const rows: CampaignAnalytic[] = [];
  const campaignBases: Record<string, { reach: number; rate: number }> = {
    "camp-1": { reach: 3800, rate: 0.09 },
    "camp-2": { reach: 2600, rate: 0.07 },
    "camp-3": { reach: 1200, rate: 0.12 },
    "camp-5": { reach: 1900, rate: 0.06 },
  };
  const variation = [0.82, 0.95, 1.08, 0.9, 1.15, 1.02, 1.2, 1.08];

  Object.entries(campaignBases).forEach(([campaignId, base], campaignIndex) => {
    for (let day = 0; day < 12; day += 1) {
      const factor = variation[(day + campaignIndex) % variation.length];
      const reach = Math.round(base.reach * factor);
      const impressions = Math.round(reach * 1.35);
      const engagements = Math.round(reach * base.rate);
      rows.push({
        id: `${campaignId}-day-${day}`,
        business_id: DEMO_BUSINESS_ID,
        user_id: DEMO_USER.id,
        campaign_id: campaignId,
        date: isoDate((11 - day) * 2 + campaignIndex),
        reach,
        impressions,
        clicks: Math.round(reach * 0.045),
        engagements,
        conversions: Math.round(engagements * 0.16),
      });
    }
  });

  return rows;
}

export const demoAnalytics = createAnalytics();

export function getDemoOverview(): OverviewData {
  const performance = demoPerformance;

  return {
    totalCampaigns: demoCampaigns.length,
    activeCampaigns: demoCampaigns.filter((campaign) => campaign.status === "active").length,
    estimatedReach: DEMO_REACH,
    engagementRate: Number(((DEMO_ENGAGEMENT / DEMO_REACH) * 100).toFixed(1)),
    contentGenerated: demoContent.length + 20,
    conversions: DEMO_CONVERSIONS,
    reachTrend: 18.4,
    engagementTrend: 2.1,
    recentCampaigns: [...demoCampaigns]
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .slice(0, 5),
    performance,
    suggestions: demoSuggestions,
    contentThisWeek: 5,
  };
}

const demoCampaignReach: Record<string, number> = {
  "camp-1": 16400,
  "camp-2": 12200,
  "camp-3": 6100,
  "camp-5": 7300,
  "camp-7": 6240,
};

export const demoAnalyticsView: AnalyticsData = {
  totals: {
    reach: DEMO_REACH,
    impressions: 67536,
    clicks: 2171,
    engagement: DEMO_ENGAGEMENT,
    conversions: DEMO_CONVERSIONS,
    engagementRate: 5.6,
    clickRate: 3.2,
    conversionRate: 2.7,
  },
  series: demoPerformance,
  channels: [
    { channel: "Instagram", reach: 22400, engagement: 1880 },
    { channel: "Facebook", reach: 12800, engagement: 860 },
    { channel: "Email", reach: 6240, engagement: 520 },
    { channel: "Google Business", reach: 4300, engagement: 280 },
    { channel: "TikTok", reach: 2500, engagement: 218 },
  ],
  campaigns: demoCampaigns
    .filter((campaign) => demoCampaignReach[campaign.id])
    .map((campaign) => {
      const reach = demoCampaignReach[campaign.id];
      return {
        id: campaign.id,
        name: campaign.name,
        channel: campaign.channel,
        status: campaign.status,
        reach,
        impressions: Math.round(reach * 1.4),
        engagement: Math.round(reach * 0.078),
        conversions: Math.round(reach * 0.027),
      };
    }),
};

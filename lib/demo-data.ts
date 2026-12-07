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
  email: "maya@bloomandbean.co",
  name: "Maya Chen",
};

export const DEMO_BUSINESS_ID = "5a1f0b9e-0000-4000-8000-000000000001";

export const demoBusiness: Business = {
  id: DEMO_BUSINESS_ID,
  user_id: DEMO_USER.id,
  name: "Bloom & Bean Café",
  category: "Cafe & Bakery",
  description:
    "A cozy neighborhood café serving small-batch coffee, house-made pastries and slow weekend brunches in the heart of Portland.",
  location: "Alberta Arts District, Portland, OR",
  target_audience: "Young professionals, local families and remote workers",
  price_range: "Mid-range ($$)",
  platforms: ["Instagram", "TikTok", "Facebook", "Google Business"],
  created_at: isoDate(86),
  updated_at: isoDate(2),
};

export const demoProducts: Product[] = [
  {
    id: "prod-1",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Signature Lavender Latte",
    description: "House-made lavender syrup, double espresso, steamed oat milk.",
    price: 5.5,
    created_at: isoDate(70),
  },
  {
    id: "prod-2",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Sourdough Avocado Toast",
    description: "72-hour sourdough, smashed avocado, chili crunch, soft egg.",
    price: 9,
    created_at: isoDate(68),
  },
  {
    id: "prod-3",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Weekend Brunch Platter",
    description: "For two: pastries, seasonal fruit, eggs, and bottomless drip coffee.",
    price: 18,
    created_at: isoDate(50),
  },
  {
    id: "prod-4",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Cold Brew Flight",
    description: "Three rotating single-origin cold brews served on a tasting board.",
    price: 12,
    created_at: isoDate(32),
  },
];

export const demoCampaigns: Campaign[] = [
  {
    id: "camp-1",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Spring Lavender Latte Launch",
    objective: "New product launch",
    channel: "Instagram",
    status: "active",
    budget: 450,
    start_date: isoDate(12),
    end_date: isoDate(-9),
    description:
      "Introduce the seasonal lavender latte with a 3-post story sequence, a reel and a limited-time bundle.",
    offer_code: null,
    discount_percent: null,
    created_at: isoDate(16),
  },
  {
    id: "camp-2",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Weekend Brunch Bundle",
    objective: "Sales & conversions",
    channel: "Facebook",
    status: "active",
    budget: 600,
    start_date: isoDate(6),
    end_date: isoDate(-15),
    description:
      "Promote the two-person brunch platter to local families and weekend visitors with a reservation link.",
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
      "Re-engage past regulars with a refreshed loyalty program: every 8th coffee is on the house.",
    offer_code: null,
    discount_percent: null,
    created_at: isoDate(4),
  },
  {
    id: "camp-4",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Summer Iced Drink Teaser",
    objective: "Brand awareness",
    channel: "TikTok",
    status: "draft",
    budget: 300,
    start_date: isoDate(-14),
    end_date: isoDate(-45),
    description:
      "Short-form teaser series counting down to the summer iced menu, featuring the cold brew flight.",
    offer_code: null,
    discount_percent: null,
    created_at: isoDate(2),
  },
  {
    id: "camp-5",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Neighbor Appreciation Week",
    objective: "Seasonal promotion",
    channel: "In-store",
    status: "completed",
    budget: 200,
    start_date: isoDate(38),
    end_date: isoDate(24),
    description:
      "10% off for anyone who lives within a mile of the café. Shared on Google Business and Instagram.",
    offer_code: "NEIGHBOR10",
    discount_percent: 10,
    created_at: isoDate(42),
  },
  {
    id: "camp-6",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Student Study Hours",
    objective: "Lead generation",
    channel: "WhatsApp",
    status: "paused",
    budget: 150,
    start_date: isoDate(22),
    end_date: isoDate(-8),
    description:
      "Midweek study sessions with free refills for students. Paused while we test a new time slot.",
    offer_code: "STUDY15",
    discount_percent: 15,
    created_at: isoDate(26),
  },
  {
    id: "camp-7",
    business_id: DEMO_BUSINESS_ID,
    user_id: DEMO_USER.id,
    name: "Mother's Day Gift Boxes",
    objective: "Seasonal promotion",
    channel: "Instagram",
    status: "completed",
    budget: 380,
    start_date: isoDate(58),
    end_date: isoDate(44),
    description:
      "Limited gift boxes with house-made granola, coffee beans and a handwritten note. Sold out in four days.",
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
    topic: "Lavender latte spring launch",
    body:
      "Spring has officially arrived at Bloom & Bean.\n\nMeet the Lavender Latte: house-made lavender syrup, a double shot of our signature espresso and steamed oat milk. Floral, smooth and just sweet enough to feel like a small celebration in the middle of your day.\n\nAvailable for a limited time at our Alberta Arts District café. Pair it with a warm croissant and thank us later.\n\nOrder ahead or stop by before the afternoon rush.\n\n#BloomAndBean #PortlandCoffee #LavenderLatte #SupportLocalPDX",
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
    topic: "Weekend brunch for two",
    body:
      "Weekends are better with someone you love and a table full of good food.\n\nOur Weekend Brunch Platter for two is back: fresh pastries, seasonal fruit, farm eggs, and bottomless drip coffee. Everything is made in-house, and the sourdough is baked the morning you eat it.\n\nBring a friend, a partner or a neighbor this Saturday or Sunday. Walk-ins welcome, or reserve a table through our website.\n\nWe would love to see you at Bloom & Bean.",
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
      "Subject: Your next coffee might be on us\n\nHi there,\n\nYou have been part of the Bloom & Bean family for a while, and we want to say thank you properly. Our loyalty program is getting a refresh.\n\nStarting next week, every 8th coffee is free. No app, no card to keep track of — just give us the email you signed up with at the counter and we will do the rest.\n\nAs a returning regular, you also get a free pastry on your next visit. Show this email at the register.\n\nSee you soon,\nMaya and the Bloom & Bean team",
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
    title: "Post your lavender latte reel on Friday at 4 PM",
    description:
      "Your Instagram audience is most active Friday afternoon. A 15-second reel featuring the pour shot could add an estimated 6.4K reach before the weekend.",
    impact: "High",
    category: "Content timing",
    actionLabel: "Create content",
    href: "/studio?format=Instagram+caption&topic=Lavender+latte+reel",
  },
  {
    id: "sug-2",
    title: "Bundle the cold brew flight with a pastry",
    description:
      "Customers who order the flight rarely add food. A $15 bundle can lift average order value by 12% without discounting your core products.",
    impact: "High",
    category: "Offers",
    actionLabel: "Create offer",
    href: "/offers?name=Cold+Brew+%2B+Pastry+Bundle",
  },
  {
    id: "sug-3",
    title: "Win back regulars who have not visited in 30 days",
    description:
      "About 420 loyalty customers have not visited this month. A short email with a free pastry could recover 8–12% of them.",
    impact: "Medium",
    category: "Retention",
    actionLabel: "Plan campaign",
    href: "/campaigns?name=We+Miss+You+Winback&channel=Email",
  },
  {
    id: "sug-4",
    title: "Claim and refresh your Google Business profile",
    description:
      "Your profile is missing weekend hours and recent photos. Complete profiles get up to 2× more direction requests from nearby customers.",
    impact: "Medium",
    category: "Local SEO",
    actionLabel: "Update profile",
    href: "/business",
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

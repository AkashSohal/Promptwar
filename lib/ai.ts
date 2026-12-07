import type { Business, Campaign, CustomerInsight, Product, Suggestion } from "@/lib/types";

type ContentInput = {
  business: Business;
  platform: string;
  format: string;
  tone: string;
  goal: string;
  topic: string;
};

const toneHooks: Record<string, string[]> = {
  "Friendly & Warm": [
    "Some things are simply better shared.",
    "A little moment of joy, made just for you.",
    "You know that feeling when everything just clicks?",
  ],
  "Bold & Energetic": [
    "Stop scrolling. This one is worth your attention.",
    "This is your sign to treat yourself today.",
    "Big flavor. Zero compromise. Let's go.",
  ],
  Professional: [
    "Quality you can count on, every single time.",
    "Thoughtfully made, consistently delivered.",
    "Built around what matters most to our customers.",
  ],
  Playful: [
    "Warning: dangerously good things ahead.",
    "We made something and we are a little obsessed.",
    "Your plans just got a lot more interesting.",
  ],
  Luxurious: [
    "An experience designed to be savored.",
    "Understated elegance, crafted in every detail.",
    "For those who appreciate the finer things.",
  ],
  Informative: [
    "Here is what is new at our place this week.",
    "A quick look at what makes this one different.",
    "Everything you need to know, in one place.",
  ],
};

const goalCtas: Record<string, string> = {
  "Drive foot traffic": "Stop by today — we would love to see you.",
  "Boost online orders": "Order online in a couple of clicks and skip the wait.",
  "Increase followers": "Follow along for more behind-the-scenes moments.",
  "Promote a new product": "Try it while it is here — limited quantities available.",
  "Build brand awareness": "Tag someone who needs to know about this.",
  "Re-engage past customers": "Come back and see what has changed — we saved your spot.",
};

const categoryHashtags: Record<string, string[]> = {
  Restaurant: ["FoodieFinds", "LocalEats", "SupportLocal"],
  "Cafe & Bakery": ["CoffeeLovers", "LocalCafe", "FreshlyBaked"],
  "Retail Shop": ["ShopSmall", "LocalShopping", "NewArrivals"],
  "Home-Based Business": ["ShopSmall", "Handmade", "MadeWithLove"],
  "Beauty & Wellness": ["SelfCare", "GlowUp", "WellnessJourney"],
  "Fitness & Sports": ["FitnessMotivation", "TrainHard", "HealthyHabits"],
  "Professional Services": ["SmallBusiness", "ExpertAdvice", "WorkWithUs"],
  "E-commerce": ["OnlineShopping", "NewDrop", "ShopNow"],
  "Creative Studio": ["CreativeWork", "DesignInspo", "MadeByHand"],
  Education: ["LearnSomethingNew", "CommunityLearning", "GrowthMindset"],
  Other: ["SmallBusiness", "SupportLocal", "CommunityFirst"],
};

function pick<T>(items: T[], seed: number) {
  return items[seed % items.length];
}

function hashtagsFor(business: Business) {
  const base = categoryHashtags[business.category] ?? categoryHashtags.Other;
  const nameTag = business.name.replace(/[^a-zA-Z0-9]/g, "");
  const city = business.location.split(",")[0].replace(/[^a-zA-Z0-9]/g, "");
  return [nameTag, city ? `Shop${city}` : "ShopLocal", ...base]
    .filter(Boolean)
    .slice(0, 5)
    .map((tag) => `#${tag}`)
    .join(" ");
}

function audienceLine(business: Business) {
  if (business.target_audience) {
    return `Made for ${business.target_audience.toLowerCase()} who want something genuinely worth their time.`;
  }
  return "Made for people who appreciate quality, care and a personal touch.";
}

export function generateMarketingContent(input: ContentInput): string {
  const { business, platform, format, tone, goal, topic } = input;
  const seed = (topic.length + format.length + platform.length) % 3;
  const hook = pick(toneHooks[tone] ?? toneHooks["Friendly & Warm"], seed);
  const cta = goalCtas[goal] ?? goalCtas["Build brand awareness"];
  const hashtags = hashtagsFor(business);
  const location = business.location || "our neighborhood";
  const name = business.name;
  const audience = audienceLine(business);
  const topicLine = topic.trim() || "something new";

  if (format === "TikTok script") {
    return [
      `HOOK (0–3s): ${hook} We just launched ${topicLine.toLowerCase()} at ${name}.`,
      "",
      `SCENE 1 (3–8s): Close-up of the product being prepared in ${location}. Add a quick text overlay: "${topicLine}".`,
      "",
      `SCENE 2 (8–15s): Show a happy customer reacting. Voiceover: "${audience}"`,
      "",
      `SCENE 3 (15–22s): Wide shot of the space with the afternoon light. Voiceover: "${cta}"`,
      "",
      `CLOSER (22–25s): Logo, location and a clear call to action on screen.`,
      "",
      `Captions: ${hashtags}`,
    ].join("\n");
  }

  if (format === "Email newsletter") {
    return [
      `Subject: ${topicLine} at ${name}`,
      "",
      `Hi there,`,
      "",
      `${hook} ${topicLine} is officially here, and we think you are going to love it.`,
      "",
      `We put this together with the same care we bring to everything at ${name}: real ingredients, thoughtful details and a little bit of joy. ${audience}`,
      "",
      `${cta}`,
      "",
      `Warmly,`,
      `The ${name} team`,
      "",
      `${location}`,
    ].join("\n");
  }

  if (format === "SMS promo") {
    return `${name}: ${topicLine} is here. ${cta} Reply STOP to opt out.`;
  }

  if (format === "Product description") {
    return [
      `${topicLine} — made fresh at ${name}.`,
      "",
      `${hook} This is one of our favorites for a reason: simple, thoughtful and made to be enjoyed slowly.`,
      "",
      `${audience} Available now at ${location}.`,
      "",
      `${cta}`,
    ].join("\n");
  }

  if (format === "Google Business update") {
    return [
      `${topicLine} is now available at ${name}.`,
      "",
      `${hook} We are a local ${business.category.toLowerCase()} in ${location}, and everything we make is prepared with care for ${business.target_audience.toLowerCase() || "our community"}.`,
      "",
      `${cta} We look forward to welcoming you.`,
    ].join("\n");
  }

  if (format === "Facebook post") {
    return [
      `${hook}`,
      "",
      `We are excited to share ${topicLine.toLowerCase()} at ${name}. ${audience} Every detail is made with care, and we are proud to serve this community in ${location}.`,
      "",
      `${cta}`,
      "",
      `See you soon.`,
    ].join("\n");
  }

  return [
    `${hook}`,
    "",
    `${topicLine} just landed at ${name}.`,
    "",
    `${audience} Find us in ${location}, and let us know what you think when you try it.`,
    "",
    `${cta}`,
    "",
    hashtags,
  ].join("\n");
}

export function generateSuggestions(
  business: Business | null,
  campaigns: Campaign[],
  totals?: { reach: number; engagementRate: number; conversions: number },
): Suggestion[] {
  const topChannel = campaigns.find((campaign) => campaign.status === "active")?.channel
    ?? business?.platforms?.[0]
    ?? "Instagram";
  const category = business?.category ?? "small business";
  const activeCampaign = campaigns.find((campaign) => campaign.status === "active");
  const offerTitle = /cafe|restaurant/i.test(category)
    ? "Introduce a student or weekday regular discount"
    : /retail|e-commerce/i.test(category)
      ? "Test a limited-time product bundle"
      : "Offer a first-visit incentive to new customers";
  const engagementDescription = totals && totals.engagementRate < 4
    ? `Your current engagement rate is ${totals.engagementRate}%. Try a short customer story or question on ${topChannel} and compare the response.`
    : `Share a customer story or product demo on ${topChannel}, then invite a simple reply to start a conversation.`;

  return [
    {
      id: "rec-category-offer",
      title: offerTitle,
      description: `Make the offer relevant to ${business?.target_audience || "your local customers"} and set a clear end date.`,
      impact: "High",
      category: "Offers",
      actionLabel: "Create offer",
      href: "/offers",
    },
    {
      id: "rec-platform-engagement",
      title: `Improve ${topChannel} engagement`,
      description: engagementDescription,
      impact: "High",
      category: "Social engagement",
      actionLabel: "Create content",
      href: "/studio",
    },
    {
      id: "rec-campaign-action",
      title: activeCampaign
        ? `Add a weekend promotion to ${activeCampaign.name}`
        : "Schedule a focused 7-day promotion",
      description: activeCampaign
        ? `Use the existing ${activeCampaign.channel} campaign to test a weekend offer for ${category.toLowerCase()} customers.`
        : `Choose one product, one audience and ${topChannel} as the primary channel; review results at the end of the week.`,
      impact: "Medium",
      category: "Campaign planning",
      actionLabel: "Plan campaign",
      href: "/campaigns",
    },
  ];
}

const categorySegments: Record<string, { segment: string; behavior: string; channel: string }[]> = {
  "Cafe & Bakery": [
    { segment: "College students", behavior: "Afternoon study visits; responds to affordable drinks and loyalty deals.", channel: "TikTok" },
    { segment: "Working professionals", behavior: "Morning coffee runs and convenient pre-orders.", channel: "Instagram" },
    { segment: "Local residents", behavior: "Repeat visits and neighborhood events or seasonal specials.", channel: "Google Business" },
    { segment: "Food enthusiasts", behavior: "Tries new menu items and shares distinctive product photos.", channel: "Instagram" },
  ],
  "Retail Shop": [
    { segment: "Local gift shoppers", behavior: "Weekend visits, responds to new arrivals.", channel: "Instagram" },
    { segment: "Repeat regulars", behavior: "Monthly purchases, loyal to specific brands.", channel: "Email" },
    { segment: "Impulse buyers", behavior: "Responds to limited-time offers and bundles.", channel: "TikTok" },
    { segment: "Neighborhood browsers", behavior: "Walk-in traffic, price-conscious and interested in local finds.", channel: "Google Business" },
  ],
  Restaurant: [
    { segment: "Date-night diners", behavior: "Books evening tables, values atmosphere.", channel: "Instagram" },
    { segment: "Family groups", behavior: "Weekend bookings and group menus.", channel: "Facebook" },
    { segment: "Office lunches", behavior: "Midweek orders and catering inquiries.", channel: "Email" },
    { segment: "Local food explorers", behavior: "Tries new menus and shares photos.", channel: "TikTok" },
  ],
  "Beauty & Wellness": [
    { segment: "Self-care regulars", behavior: "Monthly appointments and loyalty offers.", channel: "Instagram" },
    { segment: "First-time clients", behavior: "Researches reviews before booking.", channel: "Google Business" },
    { segment: "Gift buyers", behavior: "Seasonal spikes around holidays.", channel: "Facebook" },
    { segment: "Local professionals", behavior: "Evening and weekend appointments.", channel: "Email" },
  ],
};

export function generateCustomerInsights(
  business: Business | null,
  products: Product[] = [],
): CustomerInsight[] {
  const category = business?.category ?? "Other";
  const productName = products[0]?.name;
  const segments =
    categorySegments[category] ?? [
      { segment: "Local regulars", behavior: "Frequent repeat purchases and referrals.", channel: "Instagram" },
      { segment: "New neighbors", behavior: "Discovers businesses through local search.", channel: "Google Business" },
      { segment: "Deal seekers", behavior: "Responds to time-limited promotions.", channel: "Facebook" },
      { segment: "Community advocates", behavior: "Shares and recommends to friends.", channel: "WhatsApp" },
    ];

  const shares = [34, 26, 22, 18];
  const sizes = ["1,240", "960", "720", "520"];
  const growth = [18, 12, 27, 9];

  return segments.slice(0, 4).map((segment, index) => ({
    ...segment,
    behavior: productName
      ? `${segment.behavior} Likely to be interested in ${productName}.`
      : segment.behavior,
    share: shares[index] ?? 5,
    size: `${sizes[index] ?? "120"} people`,
    growth: growth[index] ?? 5,
  }));
}

import {
  BarChart3,
  Bot,
  CalendarRange,
  LayoutDashboard,
  Lightbulb,
  Megaphone,
  Settings,
  Sparkles,
  Store,
  Tag,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
};

export const SIDEBAR_NAV: { group: string; items: NavItem[] }[] = [
  {
    group: "Workspace",
    items: [
      {
        label: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
        description: "Your marketing command center",
      },
      {
        label: "Business Profile",
        href: "/business",
        icon: Store,
        description: "Teach MarketMate about your brand",
      },
      {
        label: "AI Content Studio",
        href: "/studio",
        icon: Sparkles,
        description: "Generate on-brand marketing copy",
      },
      {
        label: "Campaign Planner",
        href: "/campaigns",
        icon: CalendarRange,
        description: "Plan and track promotions",
      },
    ],
  },
  {
    group: "Growth",
    items: [
      {
        label: "Customer Insights",
        href: "/customers",
        icon: Users,
        description: "Understand your audience",
      },
      {
        label: "Offers & Discounts",
        href: "/offers",
        icon: Tag,
        description: "Launch irresistible promotions",
      },
      {
        label: "Analytics",
        href: "/analytics",
        icon: BarChart3,
        description: "Track reach and engagement",
      },
      {
        label: "AI Recommendations",
        href: "/recommendations",
        icon: Lightbulb,
        description: "Next best actions for growth",
      },
    ],
  },
  {
    group: "Account",
    items: [
      {
        label: "Settings",
        href: "/settings",
        icon: Settings,
        description: "Manage your account",
      },
    ],
  },
];

export const BUSINESS_CATEGORIES = [
  "Restaurant",
  "Cafe & Bakery",
  "Retail Shop",
  "Home-Based Business",
  "Beauty & Wellness",
  "Fitness & Sports",
  "Professional Services",
  "E-commerce",
  "Creative Studio",
  "Education",
  "Other",
];

export const SOCIAL_PLATFORMS = [
  "Instagram",
  "Facebook",
  "TikTok",
  "WhatsApp",
  "X (Twitter)",
  "LinkedIn",
  "YouTube",
  "Google Business",
];

export const PLATFORM_OPTIONS = ["Instagram", "Facebook", "TikTok", "LinkedIn", "WhatsApp", "X (Twitter)"];

export const CONTENT_TONES = [
  "Friendly & Warm",
  "Bold & Energetic",
  "Professional",
  "Playful",
  "Luxurious",
  "Informative",
];

export const CONTENT_GOALS = [
  "Drive foot traffic",
  "Boost online orders",
  "Increase followers",
  "Promote a new product",
  "Build brand awareness",
  "Re-engage past customers",
];

export const CONTENT_FORMATS = [
  "Instagram caption",
  "Facebook post",
  "TikTok script",
  "Email newsletter",
  "SMS promo",
  "Product description",
  "Google Business update",
];

export const CAMPAIGN_CHANNELS = [
  "Instagram",
  "Facebook",
  "TikTok",
  "WhatsApp",
  "Email",
  "Google Business",
  "In-store",
  "Multi-channel",
];

export const CAMPAIGN_OBJECTIVES = [
  "Brand awareness",
  "Lead generation",
  "Sales & conversions",
  "Customer retention",
  "New product launch",
  "Seasonal promotion",
];

export const CAMPAIGN_STATUSES = ["draft", "scheduled", "active", "completed", "paused"] as const;

export const PRICE_RANGES = [
  "Budget friendly ($)",
  "Mid-range ($$)",
  "Premium ($$$)",
  "Luxury ($$$$)",
];

export const TARGET_AUDIENCES = [
  "Local families",
  "Young professionals",
  "Students",
  "Tourists & visitors",
  "Remote workers",
  "Health-conscious customers",
  "Small business owners",
  "Affluent shoppers",
  "Gen Z",
  "Millennials",
  "Seniors",
];

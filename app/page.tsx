import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CalendarRange,
  CheckCircle2,
  ChevronRight,
  Lightbulb,
  LineChart,
  Megaphone,
  Quote,
  Sparkles,
  Star,
  Store,
  Tag,
  Target,
  TrendingUp,
  Users,
  Wand2,
  Zap,
} from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { LandingNavbar } from "@/components/landing/navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Wand2,
    title: "AI Content Studio",
    description:
      "Turn a one-line idea into polished captions, posts, scripts and emails that sound exactly like your brand.",
    accent: "from-violet-500 to-purple-600",
  },
  {
    icon: CalendarRange,
    title: "Campaign Planner",
    description:
      "Plan weekly and seasonal promotions with a clear calendar, budget guidance and channel recommendations.",
    accent: "from-indigo-500 to-blue-600",
  },
  {
    icon: Users,
    title: "Customer Insights",
    description:
      "Understand who your best customers are, what they care about and where they spend their attention.",
    accent: "from-fuchsia-500 to-violet-600",
  },
  {
    icon: Tag,
    title: "Offers & Discounts",
    description:
      "Create compelling promotions with the right discount depth, promo code and urgency — no guesswork.",
    accent: "from-purple-500 to-indigo-600",
  },
  {
    icon: BarChart3,
    title: "Marketing Analytics",
    description:
      "See reach, engagement and conversions in one clean view so every decision is backed by real numbers.",
    accent: "from-blue-500 to-indigo-600",
  },
  {
    icon: Lightbulb,
    title: "Smart Recommendations",
    description:
      "Get a prioritized list of next best actions tailored to your business, category and goals.",
    accent: "from-violet-500 to-fuchsia-600",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us about your business",
    description:
      "Add your category, location, audience and products. MarketMate builds a tailored marketing profile in minutes.",
    icon: Store,
  },
  {
    number: "02",
    title: "Generate content & campaigns",
    description:
      "Create on-brand posts, offers and full campaign plans. Edit anything, then publish when you are ready.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Track, learn and grow",
    description:
      "Watch reach and engagement climb. Get fresh AI recommendations as your business evolves.",
    icon: TrendingUp,
  },
];

const benefits = [
  "No agency retainers or freelancer wait times",
  "Content that matches your brand voice every time",
  "Campaign ideas tailored to your category and season",
  "Clear, jargon-free analytics for non-marketers",
  "Built for busy owners — minutes, not hours",
  "One workspace for content, offers and planning",
];

function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] animate-fade-up reveal-2">
      <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-violet-400/30 blur-3xl" />
      <div className="absolute -right-8 bottom-6 h-44 w-44 rounded-full bg-indigo-400/25 blur-3xl" />

      <div className="relative rounded-[26px] border border-white/70 bg-white/60 p-2.5 shadow-[0_30px_80px_-30px_rgba(76,29,149,0.35)] backdrop-blur">
        <div className="overflow-hidden rounded-[18px] border border-border/70 bg-white">
          <div className="flex items-center justify-between border-b border-border/70 bg-slate-50/80 px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="flex items-center gap-1.5 rounded-md bg-white px-2 py-1 text-[10px] font-medium text-muted-foreground shadow-sm">
              <Sparkles className="h-3 w-3 text-primary" />
              app.marketmate.ai
            </div>
            <div className="w-10" />
          </div>

          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Overview
                </p>
                <p className="mt-0.5 font-display text-sm font-bold text-foreground">
                  Good morning, Maya
                </p>
              </div>
              <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                All campaigns on track
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {[
                { label: "Reach", value: "48.2K", trend: "+18.4%" },
                { label: "Engagement", value: "7.8%", trend: "+2.1%" },
                { label: "Leads", value: "1,284", trend: "+12.9%" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-border/70 bg-white p-2.5">
                  <p className="text-[9px] font-medium uppercase tracking-wide text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 font-display text-base font-bold text-foreground">{stat.value}</p>
                  <p className="text-[9px] font-semibold text-emerald-600">{stat.trend}</p>
                </div>
              ))}
            </div>

            <div className="mt-3.5 rounded-xl border border-border/70 bg-gradient-to-b from-white to-violet-50/40 p-3.5">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold text-foreground">Campaign performance</p>
                <span className="rounded-md bg-primary-soft px-1.5 py-0.5 text-[9px] font-semibold text-primary">
                  Last 30 days
                </span>
              </div>
              <svg viewBox="0 0 340 120" className="mt-2 h-[120px] w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="heroLine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#4f46e5" />
                  </linearGradient>
                </defs>
                {[24, 52, 80, 108].map((y) => (
                  <line key={y} x1="0" y1={y} x2="340" y2={y} stroke="#eef0f5" strokeWidth="1" />
                ))}
                <path
                  d="M0,96 C28,92 40,74 66,76 C92,78 108,52 134,56 C160,60 174,40 200,42 C226,44 244,26 270,30 C296,34 316,18 340,14 L340,120 L0,120 Z"
                  fill="url(#heroArea)"
                />
                <path
                  d="M0,96 C28,92 40,74 66,76 C92,78 108,52 134,56 C160,60 174,40 200,42 C226,44 244,26 270,30 C296,34 316,18 340,14"
                  fill="none"
                  stroke="url(#heroLine)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="270" cy="30" r="4" fill="#fff" stroke="#6d28d9" strokeWidth="2.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -left-4 top-[46%] hidden w-[220px] animate-float rounded-2xl border border-border/70 bg-white p-3.5 shadow-card sm:block">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg brand-gradient text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <p className="text-[11px] font-bold text-foreground">AI suggestion</p>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
          Your weekend posts get <span className="font-semibold text-foreground">2.3× more engagement</span>.
          Schedule a Friday promo.
        </p>
        <div className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-primary">
          Apply suggestion <ChevronRight className="h-3 w-3" />
        </div>
      </div>

      <div className="absolute -right-2 -bottom-4 hidden items-center gap-2.5 rounded-2xl border border-border/70 bg-white px-3.5 py-3 shadow-card sm:flex">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50">
          <TrendingUp className="h-4 w-4 text-emerald-600" />
        </span>
        <div>
          <p className="text-[10px] font-medium text-muted-foreground">Engagement rate</p>
          <p className="font-display text-sm font-bold text-foreground">
            7.8% <span className="text-[10px] font-semibold text-emerald-600">+2.1%</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      <LandingNavbar />

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 grid-bg" />
          <div className="absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-violet-300/25 blur-[100px]" />
          <div className="absolute -right-24 top-32 -z-10 h-96 w-96 rounded-full bg-indigo-300/25 blur-[110px]" />

          <div className="container grid items-center gap-14 pb-20 pt-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 lg:pb-28 lg:pt-24">
            <div className="max-w-2xl">
              <div className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-primary/15 bg-white/80 py-1.5 pl-2 pr-3.5 text-xs font-semibold text-primary shadow-sm">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-soft">
                  <Sparkles className="h-3 w-3" />
                </span>
                AI marketing built for small businesses
                <span className="h-1 w-1 rounded-full bg-primary/40" />
                <span className="text-muted-foreground">v2.0</span>
              </div>

              <h1 className="mt-6 animate-fade-up reveal-1 font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-[3.5rem]">
                Grow Your Business with{" "}
                <span className="gradient-text">AI-Powered Marketing</span>
              </h1>

              <p className="mt-5 max-w-lg animate-fade-up reveal-2 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                MarketMate AI is your always-on marketing partner. Create campaigns, generate
                compelling content and understand your customers — without hiring an agency or
                learning complex tools.
              </p>

              <div className="mt-8 flex animate-fade-up flex-wrap items-center gap-3 reveal-3">
                <Button asChild size="lg" className="group">
                  <Link href="/signup">
                    Get Started Free
                    <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/dashboard">
                    <Zap />
                    Explore the demo
                  </Link>
                </Button>
              </div>

              <div className="mt-9 flex animate-fade-up flex-wrap items-center gap-x-5 gap-y-3 reveal-4">
                <div className="flex -space-x-2.5">
                  {["A", "M", "J", "S"].map((letter, index) => (
                    <span
                      key={letter}
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white shadow-sm"
                      style={{
                        background: [
                          "linear-gradient(135deg,#7c3aed,#a855f7)",
                          "linear-gradient(135deg,#4f46e5,#818cf8)",
                          "linear-gradient(135deg,#9333ea,#ec4899)",
                          "linear-gradient(135deg,#6366f1,#06b6d4)",
                        ][index],
                      }}
                    >
                      {letter}
                    </span>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Loved by <span className="font-semibold text-foreground">2,400+</span> local
                    business owners
                  </p>
                </div>
              </div>
            </div>

            <HeroPreview />
          </div>

          <div className="border-y border-border/70 bg-white/60">
            <div className="container flex flex-wrap items-center justify-between gap-6 py-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Built for the businesses that keep neighborhoods running
              </p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-semibold text-slate-400">
                <span>Restaurants</span>
                <span>Cafés</span>
                <span>Retail shops</span>
                <span>Salons</span>
                <span>Home studios</span>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-20 py-20 sm:py-24">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="default" className="mx-auto">
                <Sparkles className="h-3 w-3" />
                Everything you need
              </Badge>
              <h2 className="mt-4 text-balance font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                One workspace for your entire marketing engine
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                Stop juggling notes, design tools and five different apps. MarketMate brings
                content, campaigns and insights together — with AI doing the heavy lifting.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group relative overflow-hidden rounded-2xl border border-border/70 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-card"
                >
                  <div className="absolute -right-12 -top-12 h-28 w-28 rounded-full bg-primary/[0.04] transition-transform duration-500 group-hover:scale-150" />
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${feature.accent} text-white shadow-md`}
                  >
                    <feature.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-[17px] font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="relative scroll-mt-20 overflow-hidden bg-white py-20 sm:py-24">
          <div className="absolute inset-0 -z-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.06),transparent_60%)]" />
          <div className="container relative">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="indigo" className="mx-auto">
                <Target className="h-3 w-3" />
                How it works
              </Badge>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                From first login to first campaign in minutes
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                No marketing experience required. MarketMate guides you through the essentials and
                turns your business details into ready-to-use marketing.
              </p>
            </div>

            <div className="relative mt-14 grid gap-6 lg:grid-cols-3">
              <div className="absolute left-[16.6%] right-[16.6%] top-16 hidden border-t border-dashed border-primary/20 lg:block" />
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-border/70 bg-white p-6 shadow-soft"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary ring-1 ring-primary/10">
                      <step.icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-3xl font-extrabold tracking-tight text-slate-100">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="benefits" className="scroll-mt-20 py-20 sm:py-24">
          <div className="container grid items-center gap-14 lg:grid-cols-2">
            <div>
              <Badge variant="default">
                <TrendingUp className="h-3 w-3" />
                Why MarketMate
              </Badge>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Marketing that works as hard as you do
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                You did not open a business to become a full-time marketer. MarketMate gives you
                agency-level output with the simplicity of a tool built for owners.
              </p>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-center gap-4">
                <Button asChild size="lg">
                  <Link href="/signup">
                    Start growing today
                    <ArrowRight />
                  </Link>
                </Button>
                <span className="text-xs text-muted-foreground">
                  Free to start · No credit card required
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-violet-300/30 blur-3xl" />
              <div className="relative grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border/70 bg-gradient-to-br from-white to-violet-50/60 p-5 shadow-soft">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                    <Megaphone className="h-4 w-4" />
                  </div>
                  <p className="mt-4 font-display text-3xl font-extrabold text-foreground">3.2×</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    More content published per month
                  </p>
                </div>
                <div className="rounded-2xl border border-border/70 bg-gradient-to-br from-white to-indigo-50/60 p-5 shadow-soft sm:translate-y-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                    <LineChart className="h-4 w-4" />
                  </div>
                  <p className="mt-4 font-display text-3xl font-extrabold text-foreground">+41%</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    Average lift in social engagement
                  </p>
                </div>
                <div className="rounded-2xl border border-border/70 bg-gradient-to-br from-white to-fuchsia-50/50 p-5 shadow-soft sm:-translate-y-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-fuchsia-600 shadow-sm">
                    <Users className="h-4 w-4" />
                  </div>
                  <p className="mt-4 font-display text-3xl font-extrabold text-foreground">12 hrs</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    Saved every week on marketing tasks
                  </p>
                </div>
                <div className="rounded-2xl border border-border/70 bg-gradient-to-br from-white to-slate-50 p-5 shadow-soft sm:translate-y-4">
                  <Quote className="h-5 w-5 text-primary/40" />
                  <p className="mt-3 text-sm leading-relaxed text-foreground">
                    &ldquo;MarketMate wrote better promos than the agency we were paying. Our
                    weekend traffic is up 30%.&rdquo;
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                      NR
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-foreground">Nina R.</p>
                      <p className="text-[10px] text-muted-foreground">Owner, Bloom Café</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-20 sm:pb-24">
          <div className="container">
            <div className="relative overflow-hidden rounded-3xl brand-gradient px-6 py-14 text-center shadow-glow sm:px-12 sm:py-16">
              <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute -bottom-24 -right-10 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:28px_28px]" />
              <div className="relative mx-auto max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white/90 backdrop-blur">
                  <Sparkles className="h-3.5 w-3.5" />
                  Your next campaign starts here
                </span>
                <h2 className="mt-5 text-balance font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Let your business grow while you focus on what you do best
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-white/80">
                  Join thousands of local businesses using MarketMate AI to market smarter, not
                  harder.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <Button asChild size="lg" className="bg-white text-primary shadow-lg hover:bg-white/95">
                    <Link href="/signup">
                      Get Started Free
                      <ArrowRight />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-white/30 bg-white/10 text-white hover:border-white/50 hover:bg-white/15 hover:text-white"
                  >
                    <Link href="/login">I already have an account</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/70 bg-white">
        <div className="container py-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <Logo />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Your AI marketing partner for smarter business growth. Built for small businesses,
                local shops and the people behind them.
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                All systems operational
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-foreground">Product</p>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                <li><a href="#features" className="animated-underline transition-colors hover:text-foreground">Features</a></li>
                <li><a href="#how-it-works" className="animated-underline transition-colors hover:text-foreground">How it works</a></li>
                <li><a href="#benefits" className="animated-underline transition-colors hover:text-foreground">Benefits</a></li>
                <li><Link href="/dashboard" className="animated-underline transition-colors hover:text-foreground">Live demo</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-foreground">Account</p>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                <li><Link href="/signup" className="animated-underline transition-colors hover:text-foreground">Create account</Link></li>
                <li><Link href="/login" className="animated-underline transition-colors hover:text-foreground">Log in</Link></li>
                <li><Link href="/forgot-password" className="animated-underline transition-colors hover:text-foreground">Reset password</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-foreground">Company</p>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                <li><span className="cursor-default">About MarketMate</span></li>
                <li><span className="cursor-default">Privacy</span></li>
                <li><span className="cursor-default">Terms</span></li>
                <li><span className="cursor-default">Support</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row">
            <p>© {new Date().getFullYear()} MarketMate AI. All rights reserved.</p>
            <p className="flex items-center gap-1.5">
              Made for small businesses
              <span className="text-primary">·</span>
              Powered by AI
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

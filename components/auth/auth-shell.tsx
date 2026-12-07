import Link from "next/link";
import { ArrowLeft, CheckCircle2, Info, Sparkles } from "lucide-react";

import { LogoMark } from "@/components/brand/logo";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const highlights = [
  "Generate a month of content in minutes",
  "Campaign plans tailored to your business",
  "Clear insights without the marketing jargon",
];

export function AuthShell({
  children,
  eyebrow,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden brand-gradient p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">
        <div className="absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-fuchsia-300/20 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:30px_30px]" />

        <div className="relative">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
              <svg viewBox="0 0 32 32" fill="none" className="h-5 w-5">
                <path
                  d="M7 24V11.8c0-1.6 2-2.4 3.1-1.2l3.5 3.9c.7.8 1.9.8 2.6 0l3.5-3.9c1.1-1.2 3.1-.4 3.1 1.2V24"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="24.5" cy="8" r="2.2" fill="currentColor" />
              </svg>
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight">
              MarketMate <span className="text-white/60">AI</span>
            </span>
          </Link>
        </div>

        <div className="relative max-w-md">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-white/90">
            <Sparkles className="h-3.5 w-3.5" />
            Your AI marketing partner
          </span>
          <h2 className="mt-6 text-balance font-display text-4xl font-extrabold leading-[1.1] tracking-tight xl:text-[2.75rem]">
            Marketing that feels like a team of ten.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/75">
            MarketMate AI turns your business details into campaigns, content and clear next steps
            — so you can get back to running your business.
          </p>

          <ul className="mt-8 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-white/90">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-white/70" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
          <p className="text-sm leading-relaxed text-white/90">
            &ldquo;We launched three campaigns in our first week. Our café has never been this busy
            on weekdays.&rdquo;
          </p>
          <div className="mt-3 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-[11px] font-bold">
              NR
            </span>
            <div>
              <p className="text-xs font-semibold">Nina Rivera</p>
              <p className="text-[11px] text-white/60">Owner, Bloom Café · Portland</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="relative flex min-h-screen flex-col">
        <div className="flex items-center justify-between px-6 py-5 sm:px-10">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground lg:hidden">
            <LogoMark className="h-8 w-8" />
            <span className="font-display font-bold text-foreground">MarketMate AI</span>
          </Link>
          <Link
            href="/"
            className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 pb-14 pt-4 sm:px-10">
          <div className="w-full max-w-[420px] animate-fade-up">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">{eyebrow}</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground">
              {title}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{subtitle}</p>

            {!isSupabaseConfigured() && (
              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-xs leading-relaxed text-amber-900">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  Supabase is not connected yet, so authentication is unavailable. You can{" "}
                  <Link href="/dashboard" className="font-semibold underline underline-offset-2">
                    explore the demo dashboard
                  </Link>{" "}
                  while you finish setup.
                </span>
              </div>
            )}

            <div className="mt-8">{children}</div>
          </div>
        </div>
      </main>
    </div>
  );
}

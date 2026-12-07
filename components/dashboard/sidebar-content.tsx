"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CalendarRange,
  ChevronDown,
  HelpCircle,
  LayoutDashboard,
  Lightbulb,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Sparkles,
  Store,
  Tag,
  TrendingUp,
  Users,
} from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { cn, initials } from "@/lib/utils";

type SimpleNavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
};

const PRIMARY_ITEMS: SimpleNavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Campaigns", href: "/campaigns", icon: CalendarRange, badge: 7 },
  { label: "AI Studio", href: "/studio", icon: Sparkles },
  { label: "Customers", href: "/customers", icon: Users },
  { label: "Offers", href: "/offers", icon: Tag },
  { label: "Business", href: "/business", icon: Store },
];

const GROWTH_SUBITEMS: SimpleNavItem[] = [
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Recommendations", href: "/recommendations", icon: Lightbulb },
];

export function SidebarContent({
  businessName,
  userName,
  demo,
  collapsed = false,
  onToggleCollapse,
  onNavigate,
}: {
  businessName: string;
  businessCategory: string;
  userName: string;
  demo: boolean;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const [growthOpen, setGrowthOpen] = React.useState(true);

  const isActivePath = (href: string) =>
    href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href);

  const growthActive = GROWTH_SUBITEMS.some((item) => isActivePath(item.href));

  return (
    <div className="flex h-full flex-col bg-white">
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b border-sidebar-border/80",
          collapsed ? "justify-center px-2" : "justify-between px-4",
        )}
      >
        <Logo href="/dashboard" variant={collapsed ? "compact" : "default"} />
        {onToggleCollapse && !collapsed && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-border/80 bg-white text-muted-foreground transition-colors hover:bg-slate-50 hover:text-foreground"
          >
            <PanelLeftClose className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {onToggleCollapse && collapsed && (
        <div className="flex justify-center pt-3">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/80 bg-white text-muted-foreground transition-colors hover:bg-slate-50 hover:text-foreground"
          >
            <PanelLeftOpen className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <nav className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin">
        <div className="space-y-1">
          {PRIMARY_ITEMS.map((item) => {
            const active = isActivePath(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                title={collapsed ? item.label : undefined}
                className={cn(
                  "nav-link group",
                  active && "nav-link-active",
                  collapsed && "justify-center px-0",
                )}
              >
                {active && !collapsed && (
                  <span className="absolute -left-3 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-primary" />
                )}
                <item.icon
                  className={cn(
                    "h-[17px] w-[17px] shrink-0 transition-colors",
                    active ? "text-primary" : "text-slate-400 group-hover:text-slate-700",
                  )}
                />
                {!collapsed && (
                  <>
                    <span className="truncate">{item.label}</span>
                    {item.badge !== undefined && (
                      <span className="ml-auto rounded-md bg-emerald-50 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-600">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </div>

        <div className="my-3 border-t border-border/60" />

        {!collapsed ? (
          <div>
            <button
              type="button"
              onClick={() => setGrowthOpen((prev) => !prev)}
              className={cn(
                "nav-link w-full justify-between",
                growthActive && !growthOpen && "nav-link-active",
              )}
            >
              <span className="flex items-center gap-3">
                <TrendingUp
                  className={cn(
                    "h-[17px] w-[17px] shrink-0",
                    growthActive ? "text-primary" : "text-slate-400",
                  )}
                />
                <span>Growth</span>
              </span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 text-slate-400 transition-transform duration-200",
                  growthOpen && "rotate-180",
                )}
              />
            </button>

            {growthOpen && (
              <div className="ml-[21px] mt-1 space-y-0.5 border-l border-slate-200 pl-3">
                {GROWTH_SUBITEMS.map((sub) => {
                  const active = isActivePath(sub.href);
                  return (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={onNavigate}
                      className={cn(
                        "flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors",
                        active
                          ? "bg-sidebar-active font-semibold text-primary"
                          : "text-sidebar-muted hover:bg-slate-100/80 hover:text-foreground",
                      )}
                    >
                      <span className="truncate">{sub.label}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-1">
            {GROWTH_SUBITEMS.map((sub) => {
              const active = isActivePath(sub.href);
              return (
                <Link
                  key={sub.href}
                  href={sub.href}
                  onClick={onNavigate}
                  title={sub.label}
                  className={cn(
                    "nav-link justify-center px-0",
                    active && "nav-link-active",
                  )}
                >
                  <sub.icon
                    className={cn(
                      "h-[17px] w-[17px]",
                      active ? "text-primary" : "text-slate-400",
                    )}
                  />
                </Link>
              );
            })}
          </div>
        )}

        <div className="my-3 border-t border-border/60" />

        <div className="space-y-1">
          <Link
            href="/settings"
            onClick={onNavigate}
            title={collapsed ? "Settings" : undefined}
            className={cn(
              "nav-link group",
              isActivePath("/settings") && "nav-link-active",
              collapsed && "justify-center px-0",
            )}
          >
            {isActivePath("/settings") && !collapsed && (
              <span className="absolute -left-3 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-primary" />
            )}
            <Settings
              className={cn(
                "h-[17px] w-[17px] shrink-0",
                isActivePath("/settings")
                  ? "text-primary"
                  : "text-slate-400 group-hover:text-slate-700",
              )}
            />
            {!collapsed && <span>Settings</span>}
          </Link>

          <Link
            href="/recommendations"
            onClick={onNavigate}
            title={collapsed ? "Help & AI Guide" : undefined}
            className={cn("nav-link group", collapsed && "justify-center px-0")}
          >
            <HelpCircle className="h-[17px] w-[17px] shrink-0 text-slate-400 group-hover:text-slate-700" />
            {!collapsed && <span>Help &amp; AI Guide</span>}
          </Link>
        </div>
      </nav>

      <div className="shrink-0 p-3 pt-1">
        {!collapsed ? (
          <div className="relative overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_top_right,#3b82f6_0%,#1d4ed8_48%,#0f172a_100%)] p-4 text-white shadow-[0_14px_28px_-12px_rgba(29,78,216,0.55)]">
            <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-sky-300/25 blur-xl" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:12px_12px] opacity-30" />

            <div className="relative">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                <Sparkles className="h-4 w-4" />
              </span>

              <p className="mt-3 font-display text-[14px] font-bold tracking-tight text-white">
                AI Growth Coach
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-blue-100/85">
                Unlock tailored ideas and content for {businessName}.
              </p>

              <Link
                href="/studio"
                onClick={onNavigate}
                className="mt-3.5 flex w-full items-center justify-center rounded-full bg-[#3b82f6] px-4 py-2 text-[12px] font-semibold text-white shadow-[0_6px_18px_-4px_rgba(15,23,42,0.5)] transition-all hover:bg-[#2563eb]"
              >
                Open AI Studio
              </Link>
            </div>
          </div>
        ) : (
          <Link
            href="/studio"
            onClick={onNavigate}
            title="Open AI Studio"
            className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl brand-gradient text-white shadow-soft transition-transform hover:scale-105"
          >
            <Sparkles className="h-4 w-4" />
          </Link>
        )}

        {!collapsed && (
          <div className="mt-3 flex items-center gap-2.5 px-1">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">
              {initials(userName)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11.5px] font-semibold text-foreground">{userName}</p>
              <p className="truncate text-[10px] text-muted-foreground">
                {demo ? "Demo workspace" : businessName}
              </p>
            </div>
            {demo && (
              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-amber-700">
                Demo
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

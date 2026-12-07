"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  Bell,
  CalendarRange,
  LayoutDashboard,
  Lightbulb,
  LogOut,
  Menu,
  Search,
  Settings,
  Sparkles,
  Store,
  Tag,
  Users,
} from "lucide-react";

import { signOutAction } from "@/app/(auth)/actions";
import { SidebarContent } from "@/components/dashboard/sidebar-content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { initials } from "@/lib/utils";

const QUICK_COMMANDS = [
  { label: "Dashboard Overview", href: "/dashboard", icon: LayoutDashboard, hint: "Main metrics" },
  { label: "AI Content Studio", href: "/studio", icon: Sparkles, hint: "Generate posts & captions" },
  { label: "Campaign Planner", href: "/campaigns", icon: CalendarRange, hint: "Plan promotions" },
  { label: "Customer Insights", href: "/customers", icon: Users, hint: "Audience segments" },
  { label: "Offers & Discounts", href: "/offers", icon: Tag, hint: "Promo codes" },
  { label: "Analytics", href: "/analytics", icon: BarChart3, hint: "Channel performance" },
  { label: "AI Recommendations", href: "/recommendations", icon: Lightbulb, hint: "Next best actions" },
  { label: "Business Profile", href: "/business", icon: Store, hint: "Brand & products" },
  { label: "Settings", href: "/settings", icon: Settings, hint: "Workspace settings" },
];

export function DashboardTopbar({
  userName,
  userEmail,
  businessName,
  businessCategory,
  demo,
}: {
  userName: string;
  userEmail: string;
  businessName: string;
  businessCategory: string;
  demo: boolean;
}) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
        setTimeout(() => inputRef.current?.focus(), 20);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = QUICK_COMMANDS.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.hint.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-border/80 bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-7">
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation">
            <Menu />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[270px] p-0">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SidebarContent
            businessName={businessName}
            businessCategory={businessCategory}
            userName={userName}
            demo={demo}
            onNavigate={() => setMenuOpen(false)}
          />
        </SheetContent>
      </Sheet>

      <div className="relative w-full max-w-[320px]">
        <div className="flex h-9 items-center gap-2 rounded-xl border border-border/80 bg-slate-50/80 px-3 transition-colors focus-within:border-primary/40 focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/10">
          <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onFocus={() => setSearchOpen(true)}
            onBlur={() => setTimeout(() => setSearchOpen(false), 160)}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearchOpen(true);
            }}
            placeholder="Search anything..."
            className="w-full bg-transparent text-[13px] text-foreground placeholder:text-slate-400 focus:outline-none"
          />
          <kbd className="hidden shrink-0 rounded-md border border-border/80 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400 sm:inline-block">
            ⌘K
          </kbd>
        </div>

        {searchOpen && (
          <div className="absolute left-0 right-0 top-11 z-50 overflow-hidden rounded-xl border border-border bg-white p-1.5 shadow-card">
            <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Quick jump
            </p>
            <div className="max-h-64 overflow-y-auto">
              {filtered.length === 0 ? (
                <p className="px-3 py-4 text-center text-xs text-muted-foreground">
                  No matching pages found.
                </p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setSearchOpen(false);
                      setQuery("");
                      router.push(item.href);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition-colors hover:bg-primary-soft hover:text-primary"
                  >
                    <item.icon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="font-medium text-foreground">{item.label}</span>
                    <span className="ml-auto text-[10px] text-muted-foreground">{item.hint}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2">
        {demo && (
          <Badge variant="warning" className="hidden sm:inline-flex">
            Demo mode
          </Badge>
        )}

        <Link
          href="/studio"
          title="Open AI Studio"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border/80 bg-slate-50/70 text-slate-600 transition-colors hover:border-primary/25 hover:bg-primary-soft hover:text-primary"
        >
          <Sparkles className="h-4 w-4" />
        </Link>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-border/80 bg-slate-50/70 text-slate-600 transition-colors hover:border-primary/25 hover:bg-primary-soft hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary ring-2 ring-white" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-72">
            <DropdownMenuLabel className="flex items-center justify-between">
              <span>AI Notifications</span>
              <Badge variant="default" className="px-1.5 py-0 text-[10px]">
                3 new
              </Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/recommendations" className="flex flex-col items-start gap-0.5 py-2">
                <span className="text-xs font-semibold text-foreground">
                  Peak engagement window detected
                </span>
                <span className="text-[11px] text-muted-foreground">
                  Post your Friday reel at 4 PM for +6.4K reach.
                </span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/offers" className="flex flex-col items-start gap-0.5 py-2">
                <span className="text-xs font-semibold text-foreground">
                  New bundle recommendation ready
                </span>
                <span className="text-[11px] text-muted-foreground">
                  Bundle a Burger with Cold Coffee for an easy lunch offer.
                </span>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Account menu"
              className="flex items-center gap-2 rounded-full p-0.5 transition-all hover:ring-2 hover:ring-primary/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full brand-gradient text-xs font-bold text-white shadow-sm">
                {initials(userName)}
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60">
            <DropdownMenuLabel className="px-2.5 py-2">
              <span className="block text-sm font-semibold text-foreground">{userName}</span>
              <span className="block max-w-[200px] truncate text-xs text-muted-foreground">
                {userEmail || businessName}
              </span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard">
                <LayoutDashboard />
                Overview
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/business">
                <Store />
                Business profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings">
                <Settings />
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {demo ? (
              <DropdownMenuItem asChild>
                <Link href="/">
                  <LogOut />
                  Exit demo
                </Link>
              </DropdownMenuItem>
            ) : (
              <form action={signOutAction}>
                <DropdownMenuItem asChild>
                  <button type="submit" className="w-full text-rose-600 focus:text-rose-700">
                    <LogOut className="text-rose-500" />
                    Sign out
                  </button>
                </DropdownMenuItem>
              </form>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

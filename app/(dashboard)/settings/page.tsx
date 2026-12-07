import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Database,
  KeyRound,
  LogOut,
  Settings2,
  Sparkles,
  Store,
} from "lucide-react";

import { signOutAction } from "@/app/(auth)/actions";
import { PageHeader } from "@/components/dashboard/page-header";
import { ProfileForm } from "@/components/forms/profile-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAppContext } from "@/lib/queries";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const ctx = await getAppContext();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Settings"
        title="Manage your workspace"
        description="Update your account details, review your business profile and check your Supabase connection."
      />

      <div className="grid gap-5 xl:grid-cols-[1.3fr_1fr]">
        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <Settings2 className="h-3.5 w-3.5" />
                </span>
                Account details
              </CardTitle>
              <CardDescription>How you appear inside MarketMate.</CardDescription>
            </CardHeader>
            <CardContent>
              <ProfileForm
                fullName={ctx.user?.name ?? ""}
                email={ctx.user?.email ?? ""}
                readOnly={ctx.demo}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <Store className="h-3.5 w-3.5" />
                </span>
                Business profile
              </CardTitle>
              <CardDescription>
                Your brand details power every AI generation.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-border/70 bg-slate-50/50 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-foreground">
                    {ctx.business?.name ?? "No business profile yet"}
                  </p>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {ctx.business
                      ? `${ctx.business.category} · ${ctx.business.location}`
                      : "Add your business to unlock AI tools"}
                  </p>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link href="/business">
                    {ctx.business ? "Edit" : "Set up"}
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {ctx.business?.platforms?.map((platform) => (
                  <Badge key={platform} variant="secondary">
                    {platform}
                  </Badge>
                ))}
                {ctx.business?.price_range && (
                  <Badge variant="outline">{ctx.business.price_range}</Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <Database className="h-3.5 w-3.5" />
                </span>
                Supabase connection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Status</span>
                <Badge variant={ctx.configured ? "success" : "warning"}>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      ctx.configured ? "bg-emerald-500" : "bg-amber-500"
                    }`}
                  />
                  {ctx.configured ? "Connected" : "Demo mode"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Data storage</span>
                <span className="text-xs font-medium text-foreground">
                  {ctx.configured ? "Supabase Postgres" : "Sample data only"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Authentication</span>
                <span className="text-xs font-medium text-foreground">
                  {ctx.configured ? "Supabase Auth" : "Not connected"}
                </span>
              </div>

              {!ctx.configured && (
                <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50 p-3.5">
                  <p className="text-[11px] font-semibold text-amber-900">Connect in 3 steps</p>
                  <ol className="mt-2 space-y-1.5 text-[11px] leading-relaxed text-amber-900/90">
                    <li>1. Create a project at supabase.com</li>
                    <li>2. Run <code className="rounded bg-white/70 px-1 py-0.5 font-mono text-[10px]">supabase/schema.sql</code> in the SQL editor</li>
                    <li>3. Add your URL and anon key to <code className="rounded bg-white/70 px-1 py-0.5 font-mono text-[10px]">.env.local</code>, then restart</li>
                  </ol>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <KeyRound className="h-3.5 w-3.5" />
                </span>
                Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              <Button asChild variant="outline" size="sm" className="w-full justify-between">
                <Link href="/forgot-password">
                  Change password
                  <ArrowRight />
                </Link>
              </Button>
              {ctx.demo ? (
                <Button asChild variant="ghost" size="sm" className="w-full justify-between text-muted-foreground">
                  <Link href="/">
                    Exit demo workspace
                    <LogOut />
                  </Link>
                </Button>
              ) : (
                <form action={signOutAction}>
                  <Button type="submit" variant="ghost" size="sm" className="w-full justify-between text-rose-600 hover:bg-rose-50 hover:text-rose-700">
                    Sign out of your account
                    <LogOut />
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary-soft via-white to-indigo-50/60 p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <p className="text-xs font-bold text-foreground">MarketMate AI v2.0</p>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
              Your AI marketing partner for smarter business growth.
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-[10px] text-emerald-700">
              <CheckCircle2 className="h-3 w-3" />
              All systems operational
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

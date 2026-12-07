import Link from "next/link";
import { Megaphone, MoreHorizontal } from "lucide-react";

import { EmptyState } from "@/components/dashboard/empty-state";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Campaign } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

const CHANNEL_COLORS: Record<string, string> = {
  Instagram: "bg-pink-500",
  Facebook: "bg-blue-600",
  Email: "bg-emerald-500",
  TikTok: "bg-slate-800",
  "In-store": "bg-amber-500",
  WhatsApp: "bg-green-500",
  "Google Business": "bg-sky-500",
};

export function RecentCampaigns({ campaigns }: { campaigns: Campaign[] }) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-center justify-between gap-4 pb-3">
        <CardTitle className="text-[15px] font-semibold text-slate-900">
          Recent Campaigns
        </CardTitle>
        <Link
          href="/campaigns"
          aria-label="View all campaigns"
          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
        >
          <MoreHorizontal className="h-4 w-4" />
        </Link>
      </CardHeader>

      <CardContent className="px-0 pb-2 sm:px-0">
        {campaigns.length === 0 ? (
          <div className="px-5 pb-5 sm:px-6 sm:pb-6">
            <EmptyState
              icon={Megaphone}
              title="No campaigns yet"
              description="Plan your first campaign and MarketMate will help you shape the content, offers and timing."
              action={
                <Button asChild size="sm">
                  <Link href="/campaigns">Plan a campaign</Link>
                </Button>
              }
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-left text-sm">
              <thead>
                <tr className="border-y border-border/60 bg-slate-50/70 text-[10.5px] uppercase tracking-wider text-slate-400">
                  <th className="px-5 py-2.5 font-semibold sm:px-6">Campaign</th>
                  <th className="px-3 py-2.5 font-semibold">Channel</th>
                  <th className="px-3 py-2.5 font-semibold">Status</th>
                  <th className="px-3 py-2.5 font-semibold">Dates</th>
                  <th className="px-5 py-2.5 text-right font-semibold sm:px-6">Budget</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {campaigns.map((campaign) => {
                  const dotColor = CHANNEL_COLORS[campaign.channel] ?? "bg-primary";
                  return (
                    <tr
                      key={campaign.id}
                      className="transition-colors hover:bg-slate-50/80"
                    >
                      <td className="px-5 py-3 sm:px-6">
                        <Link href="/campaigns" className="group flex items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-slate-50 text-slate-600 transition-colors group-hover:border-primary/25 group-hover:bg-primary-soft group-hover:text-primary">
                            <Megaphone className="h-3.5 w-3.5" />
                          </span>
                          <div className="min-w-0">
                            <span className="block max-w-[220px] truncate text-[13px] font-semibold text-slate-900 group-hover:text-primary">
                              {campaign.name}
                            </span>
                            <span className="block text-[11px] text-slate-400">
                              {campaign.objective}
                            </span>
                          </div>
                        </Link>
                      </td>
                      <td className="px-3 py-3">
                        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-slate-600">
                          <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
                          {campaign.channel}
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        <StatusBadge status={campaign.status} />
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-[11.5px] text-slate-400">
                        {formatDate(campaign.start_date)} – {formatDate(campaign.end_date)}
                      </td>
                      <td className="px-5 py-3 text-right text-[12.5px] font-semibold text-slate-900 tabular-nums sm:px-6">
                        {formatCurrency(Number(campaign.budget))}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

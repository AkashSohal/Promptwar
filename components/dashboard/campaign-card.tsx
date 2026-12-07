"use client";

import * as React from "react";
import { CalendarDays, Info, Loader2, Tag, Trash2, Wallet } from "lucide-react";
import { toast } from "sonner";
import { useTransition } from "react";

import {
  deleteCampaignAction,
  updateCampaignStatusAction,
} from "@/app/actions/campaigns";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CAMPAIGN_STATUSES } from "@/lib/constants";
import type { Campaign, CampaignStatus } from "@/lib/types";
import { formatCurrency, formatDate, titleCase } from "@/lib/utils";

export function CampaignCard({ campaign, readOnly }: { campaign: Campaign; readOnly: boolean }) {
  const [status, setStatus] = React.useState<CampaignStatus>(campaign.status);
  const [isPending, startTransition] = React.useTransition();
  const [isDeleting, startDelete] = React.useTransition();

  const handleStatusChange = (next: string) => {
    const previous = status;
    setStatus(next as CampaignStatus);
    startTransition(async () => {
      const result = await updateCampaignStatusAction(campaign.id, next);
      if (result.error) {
        setStatus(previous);
        toast.error(result.error);
      } else {
        toast.success(`Campaign marked as ${next}.`);
      }
    });
  };

  const handleDelete = () => {
    if (!window.confirm(`Delete "${campaign.name}"? This cannot be undone.`)) return;
    startDelete(async () => {
      const result = await deleteCampaignAction(campaign.id);
      if (result.error) toast.error(result.error);
      else toast.success("Campaign deleted.");
    });
  };

  return (
    <div className="rounded-2xl border border-border/70 bg-white p-5 shadow-soft transition-all duration-200 hover:border-primary/20 hover:shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-[15px] font-bold text-foreground">{campaign.name}</h3>
            <StatusBadge status={status} />
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {campaign.objective} · {campaign.channel}
          </p>
        </div>
        {!readOnly && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="rounded-lg p-1.5 text-muted-foreground/70 transition-colors hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
            aria-label={`Delete ${campaign.name}`}
          >
            {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
          </button>
        )}
      </div>

      {campaign.description && (
        <p className="mt-3 line-clamp-4 whitespace-pre-line text-[12.5px] leading-relaxed text-muted-foreground">
          {campaign.description}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5" />
          {formatDate(campaign.start_date)} – {formatDate(campaign.end_date)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Wallet className="h-3.5 w-3.5" />
          {formatCurrency(Number(campaign.budget))}
        </span>
        {campaign.offer_code && (
          <span className="inline-flex items-center gap-1.5">
            <Tag className="h-3.5 w-3.5" />
            <Badge variant="default" className="px-2 py-0 text-[10px]">
              {campaign.offer_code}
            </Badge>
            {campaign.discount_percent ? `${campaign.discount_percent}% off` : null}
          </span>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3.5">
        <span className="text-[10px] text-muted-foreground">
          {readOnly ? (
            <span className="inline-flex items-center gap-1">
              <Info className="h-3 w-3" />
              Read-only in demo
            </span>
          ) : (
            "Update status"
          )}
        </span>
        {readOnly ? (
          <StatusBadge status={status} />
        ) : (
          <div className="flex items-center gap-2">
            {isPending && <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />}
            <Select value={status} onValueChange={handleStatusChange} disabled={isPending}>
              <SelectTrigger className="h-8 w-[132px] rounded-lg text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CAMPAIGN_STATUSES.map((option) => (
                  <SelectItem key={option} value={option} className="text-xs">
                    {titleCase(option)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import * as React from "react";
import { CalendarDays, Loader2, Tag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useTransition } from "react";

import { deleteCampaignAction } from "@/app/actions/campaigns";
import { CopyButton } from "@/components/dashboard/copy-button";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Badge } from "@/components/ui/badge";
import type { Campaign } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function OfferCard({ offer, readOnly }: { offer: Campaign; readOnly: boolean }) {
  const [isDeleting, startDelete] = useTransition();

  const handleDelete = () => {
    if (!window.confirm(`Delete offer "${offer.offer_code}"? This cannot be undone.`)) return;
    startDelete(async () => {
      const result = await deleteCampaignAction(offer.id);
      if (result.error) toast.error(result.error);
      else toast.success("Offer deleted.");
    });
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border/70 bg-white p-5 shadow-soft transition-all duration-200 hover:border-primary/20 hover:shadow-card">
      <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-primary/[0.04]" />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-[15px] font-bold text-foreground">{offer.name}</h3>
            <StatusBadge status={offer.status} />
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {offer.channel} · {offer.objective}
          </p>
        </div>
        {!readOnly && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="rounded-lg p-1.5 text-muted-foreground/70 transition-colors hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
            aria-label={`Delete offer ${offer.offer_code}`}
          >
            {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-2 rounded-xl border border-primary/20 bg-primary-soft/70 px-3 py-2">
          <Tag className="h-3.5 w-3.5 text-primary" />
          <span className="font-mono text-sm font-bold tracking-wide text-primary">
            {offer.offer_code}
          </span>
        </span>
        {offer.discount_percent ? (
          <Badge variant="default" className="px-2.5 py-1 text-[11px]">
            {offer.discount_percent}% off
          </Badge>
        ) : null}
        <CopyButton value={offer.offer_code ?? ""} variant="ghost" label="Copy code" />
      </div>

      {offer.description && (
        <p className="mt-3 line-clamp-2 text-[12.5px] leading-relaxed text-muted-foreground">
          {offer.description}
        </p>
      )}

      <div className="mt-4 flex items-center gap-1.5 border-t border-border/60 pt-3 text-[11px] text-muted-foreground">
        <CalendarDays className="h-3.5 w-3.5" />
        {formatDate(offer.start_date)} – {formatDate(offer.end_date)}
      </div>
    </div>
  );
}

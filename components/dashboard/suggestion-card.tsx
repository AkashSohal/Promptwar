import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { Suggestion } from "@/lib/types";

const impactVariant = {
  High: "default",
  Medium: "indigo",
  Low: "slate",
} as const;

export function SuggestionCard({ suggestion }: { suggestion: Suggestion }) {
  return (
    <Link
      href={suggestion.href}
      className="group block rounded-xl border border-border/70 bg-white p-4 transition-all duration-200 hover:border-primary/25 hover:bg-primary-soft/30 hover:shadow-soft"
    >
      <div className="flex items-center gap-2">
        <Badge variant={impactVariant[suggestion.impact]}>{suggestion.impact} impact</Badge>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
          {suggestion.category}
        </span>
        <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted-foreground/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>
      <p className="mt-2.5 text-[13px] font-semibold leading-snug text-foreground">
        {suggestion.title}
      </p>
      <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-muted-foreground">
        {suggestion.description}
      </p>
      <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
        <Sparkles className="h-3 w-3" />
        {suggestion.actionLabel}
      </span>
    </Link>
  );
}

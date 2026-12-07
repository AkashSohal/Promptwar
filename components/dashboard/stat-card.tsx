import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const accents = {
  violet: "text-blue-600",
  blue: "text-blue-600",
  indigo: "text-indigo-600",
  emerald: "text-emerald-600",
  amber: "text-amber-600",
  rose: "text-rose-600",
};

export function StatCard({
  label,
  value,
  hint,
  trend,
  icon: Icon,
  accent = "blue",
}: {
  label: string;
  value: string;
  hint?: string;
  trend?: number;
  icon: LucideIcon;
  accent?: keyof typeof accents;
}) {
  const hasTrend = typeof trend === "number" && Number.isFinite(trend);
  const isPositive = hasTrend && trend! > 0;
  const isNegative = hasTrend && trend! < 0;

  return (
    <div className="group relative rounded-2xl border border-border/80 bg-white p-5 shadow-soft transition-all duration-200 hover:border-primary/25 hover:shadow-card">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] font-medium text-slate-600">{label}</p>
        <Icon className={cn("h-4 w-4 shrink-0", accents[accent])} />
      </div>

      <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
        <p className="font-display text-[28px] font-bold leading-none tracking-tight text-slate-900 tabular-nums">
          {value}
        </p>

        {hasTrend && (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold",
              isPositive
                ? "bg-emerald-50 text-emerald-600"
                : isNegative
                  ? "bg-rose-50 text-rose-600"
                  : "bg-slate-100 text-slate-600",
            )}
          >
            {isPositive && <span className="text-[8px] leading-none">▲</span>}
            {isNegative && <span className="text-[8px] leading-none">▼</span>}
            {Math.abs(trend!)}%
          </span>
        )}
      </div>

      {hint && <p className="mt-2.5 text-[11.5px] text-slate-400">{hint}</p>}
    </div>
  );
}

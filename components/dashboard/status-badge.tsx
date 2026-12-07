import { Badge } from "@/components/ui/badge";
import type { CampaignStatus } from "@/lib/types";
import { titleCase } from "@/lib/utils";

const variants: Record<
  CampaignStatus,
  "success" | "indigo" | "slate" | "warning" | "secondary"
> = {
  active: "success",
  scheduled: "indigo",
  draft: "slate",
  paused: "warning",
  completed: "secondary",
};

export function StatusBadge({ status }: { status: CampaignStatus | string }) {
  const key = (status as CampaignStatus) in variants ? (status as CampaignStatus) : "draft";
  return (
    <Badge variant={variants[key]} className="capitalize">
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          key === "active"
            ? "bg-emerald-500"
            : key === "scheduled"
              ? "bg-indigo-500"
              : key === "paused"
                ? "bg-amber-500"
                : key === "completed"
                  ? "bg-slate-400"
                  : "bg-slate-400"
        }`}
      />
      {titleCase(status)}
    </Badge>
  );
}

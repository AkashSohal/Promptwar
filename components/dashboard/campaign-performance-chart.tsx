"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { CampaignPerformanceRow } from "@/lib/types";
import { formatCompact } from "@/lib/utils";

export function CampaignPerformanceChart({ data }: { data: CampaignPerformanceRow[] }) {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 28 }}>
          <CartesianGrid strokeDasharray="4 6" stroke="#eef0f5" vertical={false} />
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 10, fill: "#94a3b8" }}
            interval={0}
            angle={data.length > 3 ? -18 : 0}
            textAnchor={data.length > 3 ? "end" : "middle"}
            height={data.length > 3 ? 54 : 30}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 10, fill: "#94a3b8" }}
            tickFormatter={(value) => formatCompact(Number(value))}
            width={48}
          />
          <Tooltip formatter={(value, name) => [formatCompact(Number(value)), String(name)]} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="reach" name="Reach" fill="#7c3aed" radius={[5, 5, 0, 0]} isAnimationActive={false} />
          <Bar
            dataKey="engagement"
            name="Engagements"
            fill="#3b82f6"
            radius={[5, 5, 0, 0]}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import type { CustomerInsight } from "@/lib/types";

const COLORS = ["#7c3aed", "#8b5cf6", "#6366f1", "#a78bfa", "#4f46e5", "#c4b5fd"];

export function AudienceDonut({ data }: { data: CustomerInsight[] }) {
  const chartData = data.map((segment) => ({ name: segment.segment, value: segment.share }));

  return (
    <div className="grid items-center gap-4 sm:grid-cols-[220px_1fr]">
      <div className="relative mx-auto h-[200px] w-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={62}
              outerRadius={88}
              paddingAngle={3}
              stroke="none"
              isAnimationActive={false}
            >
              {chartData.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #e9e7f2",
                boxShadow: "0 12px 32px -16px rgba(76,29,149,0.3)",
                fontSize: 12,
                padding: "8px 10px",
              }}
              formatter={(value) => [`${value}% of audience`, ""]}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl font-extrabold text-foreground">
            {data.length}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
            segments
          </span>
        </div>
      </div>

      <div className="space-y-2.5">
        {data.map((segment, index) => (
          <div key={segment.segment} className="flex items-center gap-2.5">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="min-w-0 flex-1 truncate text-[12px] font-medium text-foreground">
              {segment.segment}
            </span>
            <span className="text-[11px] font-semibold text-muted-foreground">{segment.share}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

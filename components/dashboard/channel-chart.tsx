"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { ChannelPerformance } from "@/lib/types";
import { formatCompact } from "@/lib/utils";

export function ChannelChart({ data }: { data: ChannelPerformance[] }) {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="channelGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" stopOpacity={0.82} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 6" stroke="#eef0f5" vertical={false} />
          <XAxis
            dataKey="channel"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 10, fill: "#94a3b8" }}
            interval={0}
            angle={data.length > 4 ? -18 : 0}
            textAnchor={data.length > 4 ? "end" : "middle"}
            height={data.length > 4 ? 50 : 30}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            tickFormatter={(value) => formatCompact(Number(value))}
            width={48}
          />
          <Tooltip
            cursor={{ fill: "rgba(124,58,237,0.05)" }}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #e9e7f2",
              boxShadow: "0 12px 32px -16px rgba(76,29,149,0.3)",
              fontSize: 12,
              padding: "10px 12px",
            }}
            labelStyle={{ color: "#0f172a", fontWeight: 600, marginBottom: 4 }}
            formatter={(value) => [formatCompact(Number(value)), "Engagements"]}
          />
          <Bar
            dataKey="engagement"
            fill="url(#channelGradient)"
            radius={[8, 8, 0, 0]}
            maxBarSize={54}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

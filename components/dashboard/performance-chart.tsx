"use client";

import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { PerformancePoint } from "@/lib/types";
import { formatCompact } from "@/lib/utils";

export function PerformanceChart({
  data,
  height,
  showEngagement = true,
}: {
  data: PerformancePoint[];
  height?: number;
  showEngagement?: boolean;
}) {
  return (
    <div
      className={height ? "w-full" : "h-full min-h-[300px] w-full"}
      style={height ? { height } : undefined}
    >
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="reachGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity={0.22} />
              <stop offset="100%" stopColor="#2563eb" stopOpacity={0.01} />
            </linearGradient>
            <linearGradient id="reachStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="4 4" stroke="#eef2f6" vertical={false} />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            dy={8}
            minTickGap={22}
          />
          <YAxis
            yAxisId="reach"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            tickFormatter={(value) => formatCompact(Number(value))}
            width={46}
          />
          {showEngagement && (
            <YAxis
              yAxisId="engagement"
              orientation="right"
              tickLine={false}
              axisLine={false}
              hide
              width={0}
            />
          )}

          <Tooltip
            cursor={{ stroke: "#bfdbfe", strokeWidth: 1, strokeDasharray: "4 4" }}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #e2e8f0",
              boxShadow: "0 12px 28px -12px rgba(15,23,42,0.16)",
              fontSize: 12,
              padding: "10px 12px",
            }}
            labelStyle={{ color: "#0f172a", fontWeight: 600, marginBottom: 4 }}
            formatter={(value, name) => [formatCompact(Number(value)), String(name)]}
          />

          <Area
            yAxisId="reach"
            type="monotone"
            dataKey="reach"
            name="Reach"
            stroke="url(#reachStroke)"
            strokeWidth={2.5}
            fill="url(#reachGradient)"
            isAnimationActive={false}
            activeDot={{ r: 4, strokeWidth: 2, stroke: "#fff", fill: "#6d28d9" }}
          />
          {showEngagement && (
            <Line
              yAxisId="engagement"
              type="monotone"
              dataKey="engagement"
              name="Engagement"
              stroke="#4f46e5"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={false}
              isAnimationActive={false}
              activeDot={{ r: 4, strokeWidth: 2, stroke: "#fff", fill: "#4f46e5" }}
            />
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

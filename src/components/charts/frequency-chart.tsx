"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface TimeBucket {
  timeStart: number;
  timeEnd: number;
  timeLabel: string;
  count: number;
  positiveCount: number;
  negativeCount: number;
  neutralCount: number;
}

interface FrequencyChartProps {
  timeline: TimeBucket[];
  color: string;
}

export default function FrequencyChart({ timeline, color }: FrequencyChartProps) {
  const data = timeline.map((bucket) => ({
    time: bucket.timeLabel,
    弹幕总数: bucket.count,
    正面弹幕: bucket.positiveCount,
    中性弹幕: bucket.neutralCount,
    负面弹幕: bucket.negativeCount,
  }));

  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorPositive" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#4ade80" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorNeutral" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorNegative" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f87171" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#f87171" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis
            dataKey="time"
            stroke="rgba(255,255,255,0.4)"
            tick={{ fill: "rgba(255,255,255,0.8)", fontSize: 11 }}
            interval={4}
          />
          <YAxis
            stroke="rgba(255,255,255,0.4)"
            tick={{ fill: "rgba(255,255,255,0.8)", fontSize: 11 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1a1d2e",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              color: "#fff",
            }}
          />
          <Legend
            wrapperStyle={{ color: "rgba(255,255,255,0.7)" }}
          />
          <Area
            type="monotone"
            dataKey="弹幕总数"
            stroke={color}
            fillOpacity={1}
            fill="url(#colorTotal)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="正面弹幕"
            stroke="#4ade80"
            fillOpacity={1}
            fill="url(#colorPositive)"
            strokeWidth={1.5}
          />
          <Area
            type="monotone"
            dataKey="中性弹幕"
            stroke="#fbbf24"
            fillOpacity={1}
            fill="url(#colorNeutral)"
            strokeWidth={1.5}
          />
          <Area
            type="monotone"
            dataKey="负面弹幕"
            stroke="#f87171"
            fillOpacity={1}
            fill="url(#colorNegative)"
            strokeWidth={1.5}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

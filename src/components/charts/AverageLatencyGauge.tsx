"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

interface AverageLatencyGaugeProps {
  seconds: number;
  status: string;
  trend: number;
}

const GAUGE_SEGMENTS = [
  { value: 33, color: "#22C55E" },
  { value: 34, color: "#FACC15" },
  { value: 33, color: "#EF4444" },
];

export default function AverageLatencyGauge({
  seconds,
  status,
  trend,
}: AverageLatencyGaugeProps) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-32 w-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={GAUGE_SEGMENTS}
              dataKey="value"
              startAngle={180}
              endAngle={0}
              cx="50%"
              cy="100%"
              innerRadius="70%"
              outerRadius="100%"
              stroke="none"
            >
              {GAUGE_SEGMENTS.map((segment) => (
                <Cell key={segment.color} fill={segment.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
          <span className="text-2xl font-bold text-slate-800">
            {seconds}
            <span className="ml-1 text-sm font-medium text-slate-400">sec</span>
          </span>
        </div>
      </div>
      <span className="mt-1 rounded-full bg-amber-100 px-3 py-0.5 text-xs font-semibold text-amber-700">
        {status}
      </span>
      <span
        className={`mt-2 text-xs font-medium ${
          trend >= 0 ? "text-emerald-600" : "text-rose-600"
        }`}
      >
        {trend >= 0 ? "▲" : "▼"} {Math.abs(trend)}% vs last 7 days
      </span>
    </div>
  );
}

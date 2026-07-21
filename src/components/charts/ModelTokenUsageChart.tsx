"use client";

import { ModelUsageSlice } from "@/types/dashboard";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

interface ModelTokenUsageChartProps {
  data: ModelUsageSlice[];
  total: string;
}

export default function ModelTokenUsageChart({
  data,
  total,
}: ModelTokenUsageChartProps) {
  return (
    <div className="flex items-center gap-6">
      <div className="relative h-32 w-32 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={38}
              outerRadius={56}
              stroke="none"
            >
              {data.map((slice) => (
                <Cell key={slice.name} fill={slice.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-slate-800">{total}</span>
        </div>
      </div>
      <ul className="space-y-2">
        {data.map((slice) => (
          <li key={slice.name} className="flex items-center gap-2 text-sm">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: slice.color }}
            />
            <span className="font-semibold text-slate-700">{slice.value}%</span>
            <span className="text-slate-400">{slice.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

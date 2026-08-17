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
import type { CaseStudy } from "@/lib/case-studies";

type ResultChartProps = {
  data: CaseStudy["chart"];
};

export function ResultChart({ data }: ResultChartProps) {
  return (
    <div className="h-72 w-full sm:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(27,37,68,0.12)" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: "#6b7690", fontSize: 12 }}
            axisLine={{ stroke: "rgba(27,37,68,0.15)" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#6b7690", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={36}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: "1px solid rgba(27,37,68,0.12)",
              boxShadow: "0 8px 24px rgba(10,15,31,0.08)",
            }}
          />
          <Legend />
          <Bar dataKey="before" name="Before" fill="#1b2544" radius={[6, 6, 0, 0]} />
          <Bar dataKey="after" name="After" fill="#4C5FF2" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

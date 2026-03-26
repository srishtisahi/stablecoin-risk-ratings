"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function ScoreTrendChart({ data }: { data: { date: string; score: number }[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <LineChart data={data} margin={{ left: 6, right: 14, top: 12, bottom: 2 }}>
          <XAxis dataKey="date" tick={{ fill: "#9ab0d3", fontSize: 11 }} tickMargin={8} />
          <YAxis domain={[0, 100]} tick={{ fill: "#9ab0d3", fontSize: 11 }} width={36} />
          <Tooltip
            cursor={{ stroke: "rgba(68, 210, 255, 0.3)" }}
            contentStyle={{
              background: "#101a2d",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "10px",
              color: "#d7e2ff"
            }}
          />
          <Line dataKey="score" stroke="#44d2ff" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

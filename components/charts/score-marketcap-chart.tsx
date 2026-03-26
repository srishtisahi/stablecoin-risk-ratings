"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function ScoreMarketCapChart({
  data
}: {
  data: { ticker: string; score: number; marketCapBillions: number }[];
}) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ left: 4, right: 10, top: 12, bottom: 4 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey="ticker" tick={{ fill: "#9ab0d3", fontSize: 11 }} />
          <YAxis yAxisId="left" domain={[0, 100]} tick={{ fill: "#9ab0d3", fontSize: 11 }} width={38} />
          <YAxis yAxisId="right" orientation="right" tick={{ fill: "#9ab0d3", fontSize: 11 }} width={44} />
          <Tooltip
            contentStyle={{
              background: "#101a2d",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "10px",
              color: "#d7e2ff"
            }}
          />
          <Bar yAxisId="left" dataKey="score" fill="#44d2ff" radius={[4, 4, 0, 0]} name="Score" />
          <Bar yAxisId="right" dataKey="marketCapBillions" fill="#f6c35b" radius={[4, 4, 0, 0]} name="Mcap (B)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

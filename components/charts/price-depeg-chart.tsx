"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function PriceDepegChart({
  data
}: {
  data: { date: string; price: number; deviationPct: number }[];
}) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <LineChart data={data} margin={{ left: 6, right: 14, top: 12, bottom: 2 }}>
          <XAxis dataKey="date" tick={{ fill: "#9ab0d3", fontSize: 11 }} tickMargin={8} />
          <YAxis yAxisId="left" domain={[0.94, 1.02]} tick={{ fill: "#9ab0d3", fontSize: 11 }} width={46} />
          <YAxis yAxisId="right" orientation="right" domain={[0, "auto"]} tick={{ fill: "#9ab0d3", fontSize: 11 }} width={42} />
          <Tooltip
            cursor={{ stroke: "rgba(246, 195, 91, 0.3)" }}
            contentStyle={{
              background: "#101a2d",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "10px",
              color: "#d7e2ff"
            }}
          />
          <Line yAxisId="left" dataKey="price" stroke="#44d2ff" strokeWidth={2.2} dot={false} name="Price" />
          <Line yAxisId="right" dataKey="deviationPct" stroke="#f6c35b" strokeWidth={2.1} dot={false} name="Deviation %" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

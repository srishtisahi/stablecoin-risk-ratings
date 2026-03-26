"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#31d39a", "#44d2ff", "#f6c35b", "#ff6b86", "#a1b5d8"];

export function RatingDistributionChart({
  data
}: {
  data: { rating: string; count: number }[];
}) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="count" nameKey="rating" innerRadius={52} outerRadius={88} paddingAngle={2}>
            {data.map((entry, idx) => (
              <Cell key={entry.rating} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "#101a2d",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "10px",
              color: "#d7e2ff"
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

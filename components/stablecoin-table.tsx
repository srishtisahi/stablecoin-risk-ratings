"use client";

import Link from "next/link";
import type { StablecoinEvaluation } from "@/lib/types/stablecoin";
import { formatBillions, formatPrice } from "@/lib/utils";
import { RatingPill } from "@/components/rating-pill";
import { TrendPill } from "@/components/trend-pill";
import { Panel } from "@/components/ui/panel";
import { Badge } from "@/components/ui/badge";

export function StablecoinTable({ stablecoins }: { stablecoins: StablecoinEvaluation[] }) {
  return (
    <Panel className="overflow-x-auto p-0">
      <table className="min-w-full text-sm">
        <thead className="text-left text-xs uppercase tracking-[0.16em] text-ink/55">
          <tr className="border-b border-white/10">
            <th className="px-5 py-3">Stablecoin</th>
            <th className="px-5 py-3">Score</th>
            <th className="px-5 py-3">Rating</th>
            <th className="px-5 py-3">24h Price</th>
            <th className="px-5 py-3">Peg Deviation</th>
            <th className="px-5 py-3">Market Cap</th>
            <th className="px-5 py-3">Trend</th>
            <th className="px-5 py-3">Flags</th>
          </tr>
        </thead>
        <tbody>
          {stablecoins.map((item) => {
            const activeFlags = item.riskFlags.filter((flag) => flag.triggered).length;
            return (
              <tr key={item.stablecoin.ticker} className="border-b border-white/5 transition hover:bg-white/[0.03]">
                <td className="px-5 py-4">
                  <Link href={`/stablecoin/${item.stablecoin.ticker}`} className="font-semibold text-ink hover:text-accent">
                    {item.stablecoin.name}
                  </Link>
                  <p className="mt-1 text-xs text-ink/55">{item.stablecoin.ticker}</p>
                </td>
                <td className="px-5 py-4 font-semibold">{item.finalScore.toFixed(2)}</td>
                <td className="px-5 py-4"><RatingPill rating={item.finalRating} /></td>
                <td className="px-5 py-4">{formatPrice(item.stablecoin.price24h)}</td>
                <td className="px-5 py-4">{item.stablecoin.pegDeviationPct24h.toFixed(2)}%</td>
                <td className="px-5 py-4">{formatBillions(item.stablecoin.marketCapBillions)}</td>
                <td className="px-5 py-4"><TrendPill trend={item.trendDirection} /></td>
                <td className="px-5 py-4">
                  {activeFlags > 0 ? <Badge tone="warning">{activeFlags} active</Badge> : <Badge tone="positive">Clean</Badge>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Panel>
  );
}

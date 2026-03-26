"use client";

import { useMemo, useState } from "react";
import type { StablecoinEvaluation } from "@/lib/types/stablecoin";
import { RatingPill } from "@/components/rating-pill";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import { formatBillions, formatPrice } from "@/lib/utils";

const MAX_COMPARE = 4;

export function CompareWorkbench({ stablecoins }: { stablecoins: StablecoinEvaluation[] }) {
  const [selectedTickers, setSelectedTickers] = useState<string[]>(stablecoins.slice(0, 2).map((coin) => coin.stablecoin.ticker));

  const selected = useMemo(
    () => stablecoins.filter((coin) => selectedTickers.includes(coin.stablecoin.ticker)),
    [selectedTickers, stablecoins]
  );

  function toggle(ticker: string) {
    setSelectedTickers((prev) => {
      if (prev.includes(ticker)) {
        if (prev.length <= 2) {
          return prev;
        }
        return prev.filter((value) => value !== ticker);
      }
      if (prev.length >= MAX_COMPARE) {
        return prev;
      }
      return [...prev, ticker];
    });
  }

  const metricRows = [
    {
      label: "Final Score",
      value: (coin: StablecoinEvaluation) => coin.finalScore.toFixed(2)
    },
    {
      label: "Letter Rating",
      value: (coin: StablecoinEvaluation) => coin.finalRating
    },
    {
      label: "24h Price",
      value: (coin: StablecoinEvaluation) => formatPrice(coin.stablecoin.price24h)
    },
    {
      label: "Peg Deviation",
      value: (coin: StablecoinEvaluation) => `${coin.stablecoin.pegDeviationPct24h.toFixed(2)}%`
    },
    {
      label: "Market Cap",
      value: (coin: StablecoinEvaluation) => formatBillions(coin.stablecoin.marketCapBillions)
    },
    {
      label: "Active Flags",
      value: (coin: StablecoinEvaluation) => `${coin.riskFlags.filter((flag) => flag.triggered).length}`
    }
  ];

  return (
    <div className="space-y-6">
      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold text-white">Compare Stablecoins</h1>
            <p className="mt-1 text-sm text-ink/65">Select 2-4 assets for side-by-side credit-style analysis.</p>
          </div>
          <Badge tone="neutral">{selectedTickers.length}/4 selected</Badge>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {stablecoins.map((coin) => {
            const active = selectedTickers.includes(coin.stablecoin.ticker);
            const disabled = !active && selectedTickers.length >= MAX_COMPARE;
            return (
              <button
                key={coin.stablecoin.ticker}
                type="button"
                disabled={disabled}
                onClick={() => toggle(coin.stablecoin.ticker)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-accent bg-accent/20 text-ink"
                    : "border-white/20 bg-white/5 text-ink/70 hover:border-white/35 hover:text-ink"
                } ${disabled ? "cursor-not-allowed opacity-45" : ""}`}
              >
                {coin.stablecoin.ticker}
              </button>
            );
          })}
        </div>
      </Panel>

      <Panel className="overflow-x-auto p-0">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left">
              <th className="px-4 py-3 text-xs uppercase tracking-[0.16em] text-ink/55">Metric</th>
              {selected.map((coin) => (
                <th key={coin.stablecoin.ticker} className="px-4 py-3">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-ink">{coin.stablecoin.name}</p>
                    <div className="flex items-center gap-2">
                      <Badge>{coin.stablecoin.ticker}</Badge>
                      <RatingPill rating={coin.finalRating} />
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {metricRows.map((row) => (
              <tr key={row.label} className="border-b border-white/5">
                <td className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-ink/60">{row.label}</td>
                {selected.map((coin) => (
                  <td key={`${coin.stablecoin.ticker}-${row.label}`} className="px-4 py-3 text-ink/85">{row.value(coin)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>

      <Panel className="overflow-x-auto p-0">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-xs uppercase tracking-[0.14em] text-ink/55">
              <th className="px-4 py-3">Factor</th>
              {selected.map((coin) => (
                <th key={coin.stablecoin.ticker} className="px-4 py-3">{coin.stablecoin.ticker}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {["Reserve Quality", "Redemption Liquidity", "Depeg Stability", "Transparency", "Counterparty Risk", "Regulatory Risk", "Contagion Risk"].map((label) => (
              <tr key={label} className="border-b border-white/5">
                <td className="px-4 py-3 text-ink/70">{label}</td>
                {selected.map((coin) => {
                  const factor = coin.factors.find((item) => item.label === label);
                  return (
                    <td key={`${coin.stablecoin.ticker}-${label}`} className="px-4 py-3">
                      {factor ? `${factor.adjustedScore.toFixed(1)} (${factor.contribution.toFixed(1)})` : "-"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}

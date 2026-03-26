"use client";

import { useMemo, useState } from "react";
import type { StablecoinEvaluation } from "@/lib/types/stablecoin";
import { StablecoinTable } from "@/components/stablecoin-table";
import { Tabs } from "@/components/ui/tabs";

const TAB_OPTIONS = [
  { value: "all", label: "All Coverage" },
  { value: "investment", label: "Investment Grade" },
  { value: "speculative", label: "Speculative" },
  { value: "watch", label: "Watchlist" }
];

export function DashboardTableTabs({ stablecoins }: { stablecoins: StablecoinEvaluation[] }) {
  const [activeTab, setActiveTab] = useState("all");

  const filtered = useMemo(() => {
    if (activeTab === "investment") {
      return stablecoins.filter((coin) => ["AAA", "AA", "A", "BBB"].includes(coin.finalRating));
    }
    if (activeTab === "speculative") {
      return stablecoins.filter((coin) => ["BB", "B", "Junk"].includes(coin.finalRating));
    }
    if (activeTab === "watch") {
      return stablecoins.filter((coin) => coin.riskFlags.some((flag) => flag.triggered));
    }
    return stablecoins;
  }, [activeTab, stablecoins]);

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">Market Table</h2>
          <p className="text-xs text-ink/60">Filter by risk tier to prioritize analyst coverage.</p>
        </div>
        <Tabs options={TAB_OPTIONS} value={activeTab} onChange={setActiveTab} />
      </div>
      <StablecoinTable stablecoins={filtered} />
    </section>
  );
}

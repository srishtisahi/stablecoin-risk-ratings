import Link from "next/link";
import { notFound } from "next/navigation";
import { FactorBreakdown } from "@/components/factor-breakdown";
import { MethodologyPanel } from "@/components/methodology-panel";
import { PriceDepegChart } from "@/components/charts/price-depeg-chart";
import { ReserveComposition } from "@/components/reserve-composition";
import { RiskFlags } from "@/components/risk-flags";
import { ScoreHero } from "@/components/score-hero";
import { ScoreTrendChart } from "@/components/charts/score-trend-chart";
import { Panel } from "@/components/ui/panel";
import { getStablecoinByTicker } from "@/lib/data";

export default async function StablecoinDetailPage({ params }: { params: Promise<{ ticker: string }> }) {
  const { ticker } = await params;
  const stablecoin = getStablecoinByTicker(ticker);

  if (!stablecoin) {
    notFound();
  }

  return (
    <main className="min-h-screen px-4 pb-16 pt-8 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <ScoreHero item={stablecoin} />

        <div className="flex flex-wrap gap-3 text-sm">
          <Link href="/compare" className="rounded-lg border border-accent/60 bg-accent/15 px-4 py-2 font-semibold text-ink hover:bg-accent/25">
            Compare against peers
          </Link>
          <Link href="/methodology" className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 font-semibold text-ink/85 hover:bg-white/10">
            Review methodology
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Panel>
            <h2 className="text-lg font-semibold">Historical Score Trend</h2>
            <p className="mt-1 text-sm text-ink/65">Penalty-adjusted score trajectory (mock history).</p>
            <div className="mt-4">
              <ScoreTrendChart data={stablecoin.stablecoin.historicalScoreSeries} />
            </div>
          </Panel>
          <Panel>
            <h2 className="text-lg font-semibold">Historical Price / Depeg Trend</h2>
            <p className="mt-1 text-sm text-ink/65">Price and deviation history (mock feed).</p>
            <div className="mt-4">
              <PriceDepegChart data={stablecoin.stablecoin.historicalPriceSeries} />
            </div>
          </Panel>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <ReserveComposition stablecoin={stablecoin.stablecoin} />
          <RiskFlags riskFlags={stablecoin.riskFlags} overrideFlags={stablecoin.overrideFlags} />
        </div>

        <FactorBreakdown factors={stablecoin.factors} />

        <Panel>
          <h2 className="text-lg font-semibold">Why This Rating</h2>
          <p className="mt-3 text-sm text-ink/80">{stablecoin.explanation}</p>
          <p className="mt-3 text-xs text-ink/60">
            Initial rating: {stablecoin.initialRating}. Final rating after overrides: {stablecoin.finalRating}.
          </p>
        </Panel>

        <MethodologyPanel />
      </div>
    </main>
  );
}

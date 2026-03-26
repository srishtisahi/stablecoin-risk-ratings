import Link from "next/link";
import { MethodologyPanel } from "@/components/methodology-panel";
import { DashboardTableTabs } from "@/components/dashboard-table-tabs";
import { Panel } from "@/components/ui/panel";
import { Badge } from "@/components/ui/badge";
import { RatingDistributionChart } from "@/components/charts/rating-distribution-chart";
import { ScoreMarketCapChart } from "@/components/charts/score-marketcap-chart";
import { getEvaluatedStablecoins } from "@/lib/data";

export default function DashboardPage() {
  const stablecoins = getEvaluatedStablecoins();

  const avgScore = stablecoins.reduce((sum, item) => sum + item.finalScore, 0) / stablecoins.length;
  const investmentGrade = stablecoins.filter((item) => ["AAA", "AA", "A", "BBB"].includes(item.finalRating)).length;
  const watchlist = stablecoins.filter((item) => item.riskFlags.some((flag) => flag.triggered)).length;

  const ratingDistribution = Object.entries(
    stablecoins.reduce<Record<string, number>>((acc, item) => {
      acc[item.finalRating] = (acc[item.finalRating] ?? 0) + 1;
      return acc;
    }, {})
  ).map(([rating, count]) => ({ rating, count }));

  const chartRows = stablecoins.map((item) => ({
    ticker: item.stablecoin.ticker,
    score: Number(item.finalScore.toFixed(2)),
    marketCapBillions: Number(item.stablecoin.marketCapBillions.toFixed(2))
  }));

  return (
    <main className="min-h-screen px-4 pb-16 pt-8 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-7xl space-y-8">
        <section className="rounded-3xl border border-white/10 bg-hero-radial p-6 shadow-glow sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs uppercase tracking-[0.28em] text-ink/55">Institutional Stablecoin Risk Desk</p>
            <Badge>Mock data / transparent model</Badge>
          </div>
          <h1 className="mt-3 font-[var(--font-display)] text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Stablecoin Risk Ratings
          </h1>
          <p className="mt-4 max-w-3xl text-sm text-ink/80 sm:text-base">
            Credit-style scoring for major stablecoins with weighted factors, explicit penalties, override caps, and explainable outputs.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <Link href="/compare" className="rounded-lg border border-accent/60 bg-accent/15 px-4 py-2 font-semibold text-ink hover:bg-accent/25">
              Open compare view
            </Link>
            <Link href="/methodology" className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 font-semibold text-ink/85 hover:bg-white/10">
              Read methodology
            </Link>
          </div>
        </section>

        <section className="grid gap-3 text-sm sm:grid-cols-3">
          <Panel>
            <p className="text-xs uppercase tracking-[0.2em] text-ink/55">Coverage</p>
            <p className="mt-2 text-2xl font-semibold text-white">{stablecoins.length} Coins</p>
          </Panel>
          <Panel>
            <p className="text-xs uppercase tracking-[0.2em] text-ink/55">Investment Grade</p>
            <p className="mt-2 text-2xl font-semibold text-white">{investmentGrade}</p>
          </Panel>
          <Panel>
            <p className="text-xs uppercase tracking-[0.2em] text-ink/55">Average Score</p>
            <p className="mt-2 text-2xl font-semibold text-white">{avgScore.toFixed(2)}</p>
            <p className="mt-1 text-xs text-ink/60">{watchlist} assets currently carry risk flags.</p>
          </Panel>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <Panel>
            <h2 className="text-lg font-semibold">Score vs Market Capitalization</h2>
            <p className="mt-1 text-sm text-ink/65">Dual-axis bars: score and market cap by ticker.</p>
            <div className="mt-4">
              <ScoreMarketCapChart data={chartRows} />
            </div>
          </Panel>
          <Panel>
            <h2 className="text-lg font-semibold">Rating Distribution</h2>
            <p className="mt-1 text-sm text-ink/65">Current portfolio count by final letter rating.</p>
            <div className="mt-4">
              <RatingDistributionChart data={ratingDistribution} />
            </div>
          </Panel>
        </section>

        <DashboardTableTabs stablecoins={stablecoins} />

        <MethodologyPanel />
      </div>
    </main>
  );
}

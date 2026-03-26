import type { StablecoinEvaluation } from "@/lib/types/stablecoin";
import { RatingPill } from "@/components/rating-pill";
import { TrendPill } from "@/components/trend-pill";
import { formatBillions, formatPrice } from "@/lib/utils";

export function ScoreHero({ item }: { item: StablecoinEvaluation }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-hero-radial p-6 shadow-glow sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-ink/55">Stablecoin Rating</p>
          <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{item.stablecoin.name}</h1>
          <p className="mt-1 text-sm text-ink/70">Ticker: {item.stablecoin.ticker}</p>
          <p className="mt-4 max-w-2xl text-sm text-ink/80">{item.explanation}</p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-[0.2em] text-ink/55">Final Score</p>
          <p className="mt-1 text-4xl font-bold">{item.finalScore.toFixed(2)}</p>
          <div className="mt-3 flex items-center justify-end gap-2">
            <RatingPill rating={item.finalRating} />
            <TrendPill trend={item.trendDirection} />
          </div>
        </div>
      </div>
      <div className="mt-6 grid gap-3 text-sm text-ink/75 sm:grid-cols-3">
        <p>24h Price: <span className="font-semibold text-ink">{formatPrice(item.stablecoin.price24h)}</span></p>
        <p>Peg Deviation: <span className="font-semibold text-ink">{item.stablecoin.pegDeviationPct24h.toFixed(2)}%</span></p>
        <p>Market Cap: <span className="font-semibold text-ink">{formatBillions(item.stablecoin.marketCapBillions)}</span></p>
      </div>
    </section>
  );
}

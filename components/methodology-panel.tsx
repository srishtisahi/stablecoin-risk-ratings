import Link from "next/link";
import { getMethodologySources } from "@/lib/data";
import { getRatingBandHelp, METHODOLOGY_WEIGHTS } from "@/lib/scoring/finalRating";
import { Panel } from "@/components/ui/panel";
import { Badge } from "@/components/ui/badge";

const formula = [
  "Final Score =",
  "0.30 x Reserve Quality + 0.20 x Redemption Liquidity + 0.15 x Depeg Stability +",
  "0.10 x Transparency + 0.10 x Counterparty Risk + 0.10 x Regulatory Risk + 0.05 x Contagion Risk"
];

export function MethodologyPanel() {
  const sources = getMethodologySources();
  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Methodology Snapshot</h2>
        <Badge>Deterministic model</Badge>
      </div>
      <div className="mt-3 space-y-2 text-sm text-ink/75">
        {formula.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold text-ink">Weights</h3>
          <ul className="mt-2 space-y-1 text-xs text-ink/70">
            {METHODOLOGY_WEIGHTS.map((item) => (
              <li key={item.label}>{item.label}: {(item.weight * 100).toFixed(0)}%</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink">Rating Bands</h3>
          <ul className="mt-2 space-y-1 text-xs text-ink/70">
            {getRatingBandHelp().map((band) => <li key={band}>{band}</li>)}
          </ul>
        </div>
      </div>

      <div className="mt-4 text-xs text-ink/65">
        <p className="font-semibold text-ink/80">Source placeholders</p>
        <p className="mt-1">On-chain: {sources.onChain.join(", ")}</p>
        <p className="mt-1">Off-chain: {sources.offChain.join(", ")}</p>
      </div>

      <Link href="/methodology" className="mt-4 inline-flex text-sm font-semibold text-accent hover:underline">
        Open full methodology
      </Link>
    </Panel>
  );
}

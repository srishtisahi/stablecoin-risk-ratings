import type { FactorResult } from "@/lib/types/stablecoin";
import { Panel } from "@/components/ui/panel";

export function FactorBreakdown({ factors }: { factors: FactorResult[] }) {
  return (
    <Panel>
      <h2 className="text-lg font-semibold">Factor Breakdown</h2>
      <div className="mt-4 space-y-4">
        {factors.map((factor) => (
          <div key={factor.key} className="rounded-xl border border-white/10 p-4">
            <div className="flex items-center justify-between gap-4">
              <p className="font-medium">{factor.label}</p>
              <p className="text-sm text-ink/70">Weight {(factor.weight * 100).toFixed(0)}%</p>
            </div>
            <div className="mt-3 grid gap-2 text-sm text-ink/80 sm:grid-cols-3">
              <p>Raw: <span className="font-semibold">{factor.rawScore.toFixed(2)}</span></p>
              <p>Adjusted: <span className="font-semibold">{factor.adjustedScore.toFixed(2)}</span></p>
              <p>Contribution: <span className="font-semibold">{factor.contribution.toFixed(2)}</span></p>
            </div>
            <ul className="mt-3 space-y-1 text-xs text-ink/60">
              {factor.details.map((detail) => <li key={detail}>• {detail}</li>)}
            </ul>
            {factor.penalties.length > 0 && (
              <ul className="mt-2 space-y-1 text-xs text-danger">
                {factor.penalties.map((penalty) => (
                  <li key={penalty.reason}>Penalty: {penalty.reason} (-{penalty.points})</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </Panel>
  );
}

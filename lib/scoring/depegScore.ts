import type { FactorResult, StablecoinInput } from "@/lib/types/stablecoin";
import { clampScore, finalizeFactor, WEIGHTS } from "./shared";

export function depegScore(stablecoin: StablecoinInput): FactorResult {
  const metrics = stablecoin.depeg;

  const avgPenalty = metrics.averageDeviationPct * 45;
  const maxPenalty = metrics.maxDeviationPct * 2.2;
  const eventPenalty = metrics.depegEvents * 6;
  const recoveryPenalty = metrics.recoveryHours * 0.7;

  const rawScore = clampScore(100 - avgPenalty - maxPenalty - eventPenalty - recoveryPenalty);

  return finalizeFactor(
    {
      key: "depegStability",
      label: "Depeg Stability",
      weight: WEIGHTS.depegStability,
      penalties: [],
      details: [
        `Average deviation: ${metrics.averageDeviationPct.toFixed(2)}%`,
        `Max deviation: ${metrics.maxDeviationPct.toFixed(2)}%`,
        `Depeg events: ${metrics.depegEvents}, average recovery: ${metrics.recoveryHours.toFixed(1)}h`
      ]
    },
    rawScore,
    rawScore
  );
}

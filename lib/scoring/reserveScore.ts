import type { FactorResult, PenaltyItem, StablecoinInput } from "@/lib/types/stablecoin";
import { applyPenalties, finalizeFactor, WEIGHTS } from "./shared";

const RESERVE_QUALITY_WEIGHTS = {
  tBills: 1,
  cash: 0.95,
  repo: 0.85,
  corporateBonds: 0.6,
  unknownAssets: 0.2,
  algorithmicComponent: 0
} as const;

export function reserveScore(stablecoin: StablecoinInput): FactorResult {
  const mix = stablecoin.reserveMix;
  const weightedQuality =
    mix.tBills * RESERVE_QUALITY_WEIGHTS.tBills +
    mix.cash * RESERVE_QUALITY_WEIGHTS.cash +
    mix.repo * RESERVE_QUALITY_WEIGHTS.repo +
    mix.corporateBonds * RESERVE_QUALITY_WEIGHTS.corporateBonds +
    mix.unknownAssets * RESERVE_QUALITY_WEIGHTS.unknownAssets +
    mix.algorithmicComponent * RESERVE_QUALITY_WEIGHTS.algorithmicComponent;

  const rawScore = weightedQuality * 100;
  const penalties: PenaltyItem[] = [];

  if (!stablecoin.independentAudit) {
    penalties.push({ reason: "No independent audit", points: 20 });
  }

  if (stablecoin.reserveMix.unknownAssets > 0.2) {
    penalties.push({ reason: "Unknown assets exceed 20%", points: 15 });
  }

  const adjustedScore = applyPenalties(rawScore, penalties);

  return finalizeFactor(
    {
      key: "reserveQuality",
      label: "Reserve Quality",
      weight: WEIGHTS.reserveQuality,
      penalties,
      details: [
        `Quality-weighted reserve mix: ${(weightedQuality * 100).toFixed(1)} / 100`,
        `T-bills ${(mix.tBills * 100).toFixed(1)}%, cash ${(mix.cash * 100).toFixed(1)}%, repo ${(mix.repo * 100).toFixed(1)}%, corporate ${(mix.corporateBonds * 100).toFixed(1)}%, unknown ${(mix.unknownAssets * 100).toFixed(1)}%`
      ]
    },
    rawScore,
    adjustedScore
  );
}

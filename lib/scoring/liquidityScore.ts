import type { FactorResult, PenaltyItem, StablecoinInput } from "@/lib/types/stablecoin";
import { applyPenalties, clampScore, finalizeFactor, WEIGHTS } from "./shared";

function speedScore(hours: number): number {
  return clampScore(100 - hours * 4.5);
}

function capacityScore(capacityPct: number): number {
  return clampScore((capacityPct / 12) * 100);
}

export function liquidityScore(stablecoin: StablecoinInput): FactorResult {
  const speed = speedScore(stablecoin.redemptionSpeedHours);
  const capacity = capacityScore(stablecoin.redemptionCapacityPctOfMarketCapDaily);
  const success = clampScore(stablecoin.redemptionSuccessRatePct);

  const rawScore = speed * 0.35 + capacity * 0.35 + success * 0.3;
  const penalties: PenaltyItem[] = [];

  if (stablecoin.redemptionsPausedHistorically) {
    penalties.push({ reason: "Historical redemption pause", points: 30 });
  }

  if (stablecoin.minimumRedemptionTooHigh) {
    penalties.push({ reason: "Minimum redemption size too high", points: 15 });
  }

  const adjustedScore = applyPenalties(rawScore, penalties);

  return finalizeFactor(
    {
      key: "redemptionLiquidity",
      label: "Redemption Liquidity",
      weight: WEIGHTS.redemptionLiquidity,
      penalties,
      details: [
        `Redemption speed: ${stablecoin.redemptionSpeedHours.toFixed(1)}h`,
        `Daily redemption capacity: ${stablecoin.redemptionCapacityPctOfMarketCapDaily.toFixed(1)}% of market cap`,
        `Historical redemption success: ${stablecoin.redemptionSuccessRatePct.toFixed(1)}%`
      ]
    },
    rawScore,
    adjustedScore
  );
}

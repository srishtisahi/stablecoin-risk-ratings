import type { FactorResult, PenaltyItem } from "@/lib/types/stablecoin";

export const WEIGHTS = {
  reserveQuality: 0.3,
  redemptionLiquidity: 0.2,
  depegStability: 0.15,
  transparency: 0.1,
  counterpartyRisk: 0.1,
  regulatoryRisk: 0.1,
  contagionRisk: 0.05
} as const;

export function clampScore(value: number): number {
  return Math.max(0, Math.min(100, value));
}

export function round(value: number, precision = 2): number {
  const factor = 10 ** precision;
  return Math.round(value * factor) / factor;
}

export function applyPenalties(rawScore: number, penalties: PenaltyItem[]): number {
  const totalPenalty = penalties.reduce((sum, item) => sum + item.points, 0);
  return clampScore(rawScore - totalPenalty);
}

export function finalizeFactor(
  base: Omit<FactorResult, "rawScore" | "adjustedScore" | "contribution">,
  rawScore: number,
  adjustedScore: number
): FactorResult {
  return {
    ...base,
    rawScore: round(clampScore(rawScore)),
    adjustedScore: round(clampScore(adjustedScore)),
    contribution: round(clampScore(adjustedScore) * base.weight)
  };
}

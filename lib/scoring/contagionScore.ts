import type { FactorResult, StablecoinInput } from "@/lib/types/stablecoin";
import { clampScore, finalizeFactor, WEIGHTS } from "./shared";

export function contagionScore(stablecoin: StablecoinInput): FactorResult {
  const defiSafety = clampScore(100 - stablecoin.defiCollateralExposure);
  const dependencySafety = clampScore(100 - stablecoin.protocolDependencyRisk);
  const leverageSafety = clampScore(100 - stablecoin.leverageComposabilityRisk);

  const rawScore = defiSafety * 0.4 + dependencySafety * 0.35 + leverageSafety * 0.25;

  return finalizeFactor(
    {
      key: "contagionRisk",
      label: "Contagion Risk",
      weight: WEIGHTS.contagionRisk,
      penalties: [],
      details: [
        `DeFi collateral exposure risk: ${stablecoin.defiCollateralExposure.toFixed(1)}/100`,
        `Protocol dependency risk: ${stablecoin.protocolDependencyRisk.toFixed(1)}/100`,
        `Leverage/composability risk: ${stablecoin.leverageComposabilityRisk.toFixed(1)}/100`
      ]
    },
    rawScore,
    rawScore
  );
}

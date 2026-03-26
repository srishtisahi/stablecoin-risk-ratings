import type { FactorResult, StablecoinInput } from "@/lib/types/stablecoin";
import { clampScore, finalizeFactor, WEIGHTS } from "./shared";

export function regulatoryScore(stablecoin: StablecoinInput): FactorResult {
  const regulated = clampScore(stablecoin.regulatedStatus);
  const legal = clampScore(stablecoin.legalClarity);
  const reputation = clampScore(stablecoin.issuerReputation);

  const rawScore = regulated * 0.4 + legal * 0.3 + reputation * 0.3;

  return finalizeFactor(
    {
      key: "regulatoryRisk",
      label: "Regulatory Risk",
      weight: WEIGHTS.regulatoryRisk,
      penalties: [],
      details: [
        `Regulated status score: ${regulated.toFixed(1)}/100`,
        `Legal clarity score: ${legal.toFixed(1)}/100`,
        `Issuer reputation score: ${reputation.toFixed(1)}/100`
      ]
    },
    rawScore,
    rawScore
  );
}

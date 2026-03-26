import type { FactorResult, StablecoinInput } from "@/lib/types/stablecoin";
import { clampScore, finalizeFactor, WEIGHTS } from "./shared";

export function counterpartyScore(stablecoin: StablecoinInput): FactorResult {
  const bankDiversity = clampScore(100 - stablecoin.bankConcentrationPct);
  const custodianDiversity = clampScore(100 - stablecoin.custodianConcentrationPct);
  const jurisdictionSafety = clampScore(100 - stablecoin.jurisdictionRisk);

  const rawScore = bankDiversity * 0.4 + custodianDiversity * 0.35 + jurisdictionSafety * 0.25;

  return finalizeFactor(
    {
      key: "counterpartyRisk",
      label: "Counterparty Risk",
      weight: WEIGHTS.counterpartyRisk,
      penalties: [],
      details: [
        `Bank concentration: ${stablecoin.bankConcentrationPct.toFixed(1)}%`,
        `Custodian concentration: ${stablecoin.custodianConcentrationPct.toFixed(1)}%`,
        `Jurisdiction risk: ${stablecoin.jurisdictionRisk.toFixed(1)}/100`
      ]
    },
    rawScore,
    rawScore
  );
}

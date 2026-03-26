import type { FactorResult, StablecoinInput } from "@/lib/types/stablecoin";
import { clampScore, finalizeFactor, WEIGHTS } from "./shared";

export function transparencyScore(stablecoin: StablecoinInput): FactorResult {
  const auditFrequencyScore = clampScore((stablecoin.auditFrequencyPerYear / 12) * 100);
  const porScore = clampScore(stablecoin.proofOfReservesQuality);
  const onChainScore = clampScore(stablecoin.onChainVerifiabilityPct);

  const rawScore = auditFrequencyScore * 0.35 + porScore * 0.35 + onChainScore * 0.3;

  return finalizeFactor(
    {
      key: "transparency",
      label: "Transparency",
      weight: WEIGHTS.transparency,
      penalties: [],
      details: [
        `Audit frequency: ${stablecoin.auditFrequencyPerYear} per year`,
        `Proof-of-reserves quality: ${stablecoin.proofOfReservesQuality}/100`,
        `On-chain verifiability: ${stablecoin.onChainVerifiabilityPct.toFixed(1)}%`
      ]
    },
    rawScore,
    rawScore
  );
}

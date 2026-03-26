import type { FactorResult, RatingLetter, StablecoinEvaluation, StablecoinInput } from "@/lib/types/stablecoin";
import { reserveScore } from "./reserveScore";
import { liquidityScore } from "./liquidityScore";
import { depegScore } from "./depegScore";
import { transparencyScore } from "./transparencyScore";
import { counterpartyScore } from "./counterpartyScore";
import { regulatoryScore } from "./regulatoryScore";
import { contagionScore } from "./contagionScore";
import { applyRatingCaps } from "./overrides";
import { deriveRiskFlags } from "./riskFlags";
import { round } from "./shared";

const ratingBands: { min: number; max: number; rating: RatingLetter }[] = [
  { min: 90, max: 100, rating: "AAA" },
  { min: 80, max: 89.9999, rating: "AA" },
  { min: 70, max: 79.9999, rating: "A" },
  { min: 60, max: 69.9999, rating: "BBB" },
  { min: 50, max: 59.9999, rating: "BB" },
  { min: 40, max: 49.9999, rating: "B" },
  { min: 0, max: 39.9999, rating: "Junk" }
];

function ratingFromScore(score: number): RatingLetter {
  const band = ratingBands.find((entry) => score >= entry.min && score <= entry.max);
  return band?.rating ?? "Junk";
}

function deterministicExplanation(stablecoin: StablecoinInput, factors: FactorResult[], finalRating: RatingLetter): string {
  const positives = [...factors].sort((a, b) => b.adjustedScore - a.adjustedScore).slice(0, 2);
  const drags = [...factors].sort((a, b) => a.adjustedScore - b.adjustedScore).slice(0, 2);

  const top = positives.map((f) => f.label.toLowerCase()).join(" and ");
  const weak = drags.map((f) => f.label.toLowerCase()).join(" and ");

  return `${stablecoin.ticker} is rated ${finalRating} because of strong ${top}, but ${weak} reduce the score.`;
}

export function evaluateStablecoin(stablecoin: StablecoinInput): StablecoinEvaluation {
  const factors: FactorResult[] = [
    reserveScore(stablecoin),
    liquidityScore(stablecoin),
    depegScore(stablecoin),
    transparencyScore(stablecoin),
    counterpartyScore(stablecoin),
    regulatoryScore(stablecoin),
    contagionScore(stablecoin)
  ];

  const finalScore = round(factors.reduce((sum, factor) => sum + factor.contribution, 0));
  const initialRating = ratingFromScore(finalScore);
  const { rating: finalRating, flags } = applyRatingCaps(stablecoin, initialRating);
  const explanation = deterministicExplanation(stablecoin, factors, finalRating);

  return {
    stablecoin,
    factors,
    finalScore,
    initialRating,
    finalRating,
    overrideFlags: flags,
    riskFlags: deriveRiskFlags(stablecoin),
    explanation,
    trendDirection: stablecoin.trend
  };
}

export function evaluateMany(stablecoins: StablecoinInput[]): StablecoinEvaluation[] {
  return stablecoins.map((stablecoin) => evaluateStablecoin(stablecoin));
}

export function getRatingBandHelp(): string[] {
  return [
    "90-100 = AAA",
    "80-89 = AA",
    "70-79 = A",
    "60-69 = BBB",
    "50-59 = BB",
    "40-49 = B",
    "<40 = Junk"
  ];
}

export const METHODOLOGY_WEIGHTS = [
  { label: "Reserve Quality", weight: 0.3 },
  { label: "Redemption Liquidity", weight: 0.2 },
  { label: "Depeg Stability", weight: 0.15 },
  { label: "Transparency", weight: 0.1 },
  { label: "Counterparty Risk", weight: 0.1 },
  { label: "Regulatory Risk", weight: 0.1 },
  { label: "Contagion Risk", weight: 0.05 }
];

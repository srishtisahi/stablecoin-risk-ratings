import { stablecoinSeeds, onChainSourcePlaceholders, offChainSourcePlaceholders } from "./stablecoins";
import { evaluateMany } from "@/lib/scoring/finalRating";

export function getEvaluatedStablecoins() {
  return evaluateMany(stablecoinSeeds).sort((a, b) => b.finalScore - a.finalScore);
}

export function getStablecoinByTicker(ticker: string) {
  const normalized = ticker.toUpperCase();
  return getEvaluatedStablecoins().find((coin) => coin.stablecoin.ticker.toUpperCase() === normalized);
}

export function getMethodologySources() {
  return {
    onChain: onChainSourcePlaceholders,
    offChain: offChainSourcePlaceholders
  };
}

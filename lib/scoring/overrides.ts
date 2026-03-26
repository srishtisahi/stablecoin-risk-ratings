import type { OverrideFlag, RatingLetter, StablecoinInput } from "@/lib/types/stablecoin";

export const ratingOrder: RatingLetter[] = ["Junk", "B", "BB", "BBB", "A", "AA", "AAA"];

function minRating(a: RatingLetter, b: RatingLetter): RatingLetter {
  return ratingOrder.indexOf(a) < ratingOrder.indexOf(b) ? a : b;
}

export function applyRatingCaps(stablecoin: StablecoinInput, rating: RatingLetter): { rating: RatingLetter; flags: OverrideFlag[] } {
  const flags: OverrideFlag[] = [
    {
      rule: "Algorithmic stablecoin maximum rating BB",
      triggered: stablecoin.category === "algorithmic" || stablecoin.reserveMix.algorithmicComponent > 0,
      cap: "BB"
    },
    {
      rule: "Historical depeg >20% maximum rating B",
      triggered: stablecoin.depeg.maxDeviationPct > 20,
      cap: "B"
    },
    {
      rule: "Verifiable reserves <80% maximum rating BBB",
      triggered: stablecoin.verifiableReservesPct < 80,
      cap: "BBB"
    }
  ];

  const capped = flags.reduce((current, flag) => {
    if (!flag.triggered) {
      return current;
    }
    return minRating(current, flag.cap);
  }, rating);

  return { rating: capped, flags };
}

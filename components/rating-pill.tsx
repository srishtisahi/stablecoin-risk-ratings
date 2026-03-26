import type { RatingLetter } from "@/lib/types/stablecoin";
import { Badge } from "@/components/ui/badge";

const tones: Record<RatingLetter, "positive" | "neutral" | "warning" | "danger"> = {
  AAA: "positive",
  AA: "positive",
  A: "neutral",
  BBB: "neutral",
  BB: "warning",
  B: "danger",
  Junk: "danger"
};

export function RatingPill({ rating }: { rating: RatingLetter }) {
  return <Badge tone={tones[rating]}>{rating}</Badge>;
}

import type { Trend } from "@/lib/types/stablecoin";
import { Badge } from "@/components/ui/badge";

const labelMap: Record<Trend, string> = {
  up: "Up",
  down: "Down",
  stable: "Stable"
};

const toneMap: Record<Trend, "positive" | "danger" | "neutral"> = {
  up: "positive",
  down: "danger",
  stable: "neutral"
};

export function TrendPill({ trend }: { trend: Trend }) {
  return <Badge tone={toneMap[trend]}>{labelMap[trend]}</Badge>;
}

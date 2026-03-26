import { Panel } from "@/components/ui/panel";
import type { StablecoinInput } from "@/lib/types/stablecoin";

const keys = [
  { key: "tBills", label: "T-Bills" },
  { key: "cash", label: "Cash" },
  { key: "repo", label: "Repo" },
  { key: "corporateBonds", label: "Corporate Bonds" },
  { key: "unknownAssets", label: "Unknown Assets" },
  { key: "algorithmicComponent", label: "Algorithmic Component" }
] as const;

export function ReserveComposition({ stablecoin }: { stablecoin: StablecoinInput }) {
  return (
    <Panel>
      <h2 className="text-lg font-semibold">Reserve Composition</h2>
      <p className="mt-2 text-sm text-ink/70">{stablecoin.reserveCompositionNotes}</p>
      <div className="mt-4 space-y-3">
        {keys.map(({ key, label }) => {
          const value = stablecoin.reserveMix[key] * 100;
          return (
            <div key={key}>
              <div className="mb-1 flex items-center justify-between text-xs text-ink/70">
                <span>{label}</span>
                <span>{value.toFixed(1)}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/10">
                <div className="h-2 rounded-full bg-gradient-to-r from-accent to-cyan-300" style={{ width: `${value}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

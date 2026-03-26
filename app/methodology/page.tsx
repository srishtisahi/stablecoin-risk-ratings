import { Panel } from "@/components/ui/panel";
import { Badge } from "@/components/ui/badge";
import { getMethodologySources } from "@/lib/data";
import { METHODOLOGY_WEIGHTS, getRatingBandHelp } from "@/lib/scoring/finalRating";

const factorRows = [
  {
    factor: "Reserve Quality",
    inputs: "Reserve mix quality weights + audit/unknown-asset penalties",
    notes: "T-bills=1.0, cash=0.95, repo=0.85, corp bonds=0.6, unknown=0.2, algorithmic=0"
  },
  {
    factor: "Redemption Liquidity",
    inputs: "Redemption speed, daily capacity/market cap, success rate",
    notes: "Penalties for paused redemptions and high minimum redemption size"
  },
  {
    factor: "Depeg Stability",
    inputs: "Average deviation, max deviation, event count, recovery time",
    notes: "Heavier penalty for high max deviation and slow recovery"
  },
  {
    factor: "Transparency",
    inputs: "Audit frequency, proof-of-reserves quality, on-chain verifiability",
    notes: "Rewards frequent attestations and verifiable reserve disclosures"
  },
  {
    factor: "Counterparty Risk",
    inputs: "Bank concentration, custodian concentration, jurisdiction risk",
    notes: "Higher concentration and weaker jurisdictions reduce score"
  },
  {
    factor: "Regulatory Risk",
    inputs: "Regulated status, legal clarity, issuer reputation",
    notes: "Captures legal enforceability and issuer governance quality"
  },
  {
    factor: "Contagion Risk",
    inputs: "DeFi collateral exposure, protocol dependency, leverage risk",
    notes: "High composability and dependency increase contagion probability"
  }
];

const overrideRows = [
  "If algorithmic stablecoin, maximum rating = BB",
  "If historical depeg > 20%, maximum rating = B",
  "If verifiable reserves < 80%, maximum rating = BBB"
];

const caveats = [
  "Scores are model outputs, not investment advice.",
  "Mock data is used for MVP iteration and UX testing.",
  "Real-time integrations can change ratings materially during market stress.",
  "Override rules are deterministic and always applied after weighted scoring."
];

export default function MethodologyPage() {
  const sources = getMethodologySources();

  return (
    <main className="min-h-screen px-4 pb-16 pt-8 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <Panel>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-ink/55">Stablecoin Risk Ratings</p>
              <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Methodology</h1>
            </div>
            <Badge>Transparent weighted model</Badge>
          </div>
          <p className="mt-4 max-w-4xl text-sm text-ink/75">
            Final score is a weighted sum of seven factors with explicit penalties and deterministic override caps to emulate
            institutional credit committee controls.
          </p>
        </Panel>

        <Panel className="overflow-x-auto p-0">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-[0.14em] text-ink/55">
                <th className="px-4 py-3">Factor</th>
                <th className="px-4 py-3">Weight</th>
                <th className="px-4 py-3">Inputs</th>
                <th className="px-4 py-3">Interpretation</th>
              </tr>
            </thead>
            <tbody>
              {factorRows.map((row, idx) => (
                <tr key={row.factor} className={idx % 2 === 0 ? "bg-white/[0.01]" : undefined}>
                  <td className="px-4 py-3 font-semibold text-ink">{row.factor}</td>
                  <td className="px-4 py-3 text-ink/80">{(METHODOLOGY_WEIGHTS[idx].weight * 100).toFixed(0)}%</td>
                  <td className="px-4 py-3 text-ink/75">{row.inputs}</td>
                  <td className="px-4 py-3 text-ink/65">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <div className="grid gap-6 lg:grid-cols-2">
          <Panel>
            <h2 className="text-lg font-semibold">Override Rules</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink/75">
              {overrideRows.map((row) => (
                <li key={row} className="rounded-lg border border-white/10 px-3 py-2">{row}</li>
              ))}
            </ul>
          </Panel>

          <Panel>
            <h2 className="text-lg font-semibold">Rating Bands</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink/75">
              {getRatingBandHelp().map((band) => (
                <li key={band} className="rounded-lg border border-white/10 px-3 py-2">{band}</li>
              ))}
            </ul>
          </Panel>
        </div>

        <Panel>
          <h2 className="text-lg font-semibold">Data Integration Map</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 text-sm text-ink/75">
            <div>
              <p className="font-semibold text-ink">On-chain connectors</p>
              <ul className="mt-2 space-y-1">
                {sources.onChain.map((source) => <li key={source}>- {source}</li>)}
              </ul>
            </div>
            <div>
              <p className="font-semibold text-ink">Off-chain connectors</p>
              <ul className="mt-2 space-y-1">
                {sources.offChain.map((source) => <li key={source}>- {source}</li>)}
              </ul>
            </div>
          </div>
        </Panel>

        <Panel>
          <h2 className="text-lg font-semibold">Caveats</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink/75">
            {caveats.map((item) => (
              <li key={item} className="rounded-lg border border-white/10 px-3 py-2">{item}</li>
            ))}
          </ul>
        </Panel>
      </div>
    </main>
  );
}

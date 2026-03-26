import type { OverrideFlag, RiskFlag } from "@/lib/types/stablecoin";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";

function toneForSeverity(severity: RiskFlag["severity"]) {
  if (severity === "high") {
    return "danger" as const;
  }
  if (severity === "medium") {
    return "warning" as const;
  }
  return "neutral" as const;
}

export function RiskFlags({
  riskFlags,
  overrideFlags
}: {
  riskFlags: RiskFlag[];
  overrideFlags: OverrideFlag[];
}) {
  return (
    <Panel>
      <h2 className="text-lg font-semibold">Risk Flags</h2>
      <p className="mt-1 text-sm text-ink/65">Trigger-based diagnostics used for analyst triage and override transparency.</p>
      <div className="mt-4 space-y-2">
        {riskFlags.map((flag) => (
          <div key={flag.key} className="rounded-xl border border-white/10 px-3 py-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-ink">{flag.label}</p>
              {flag.triggered ? <Badge tone={toneForSeverity(flag.severity)}>Triggered</Badge> : <Badge tone="positive">Clear</Badge>}
            </div>
            <p className="mt-1 text-xs text-ink/65">{flag.detail}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-5 text-sm font-semibold text-ink">Override Rules</h3>
      <div className="mt-2 space-y-2">
        {overrideFlags.map((flag) => (
          <div key={flag.rule} className="flex items-center justify-between rounded-xl border border-white/10 px-3 py-2">
            <p className="text-xs text-ink/75">{flag.rule}</p>
            {flag.triggered ? <Badge tone="warning">Cap {flag.cap}</Badge> : <Badge>Not Triggered</Badge>}
          </div>
        ))}
      </div>
    </Panel>
  );
}

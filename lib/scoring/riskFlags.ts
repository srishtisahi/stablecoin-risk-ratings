import type { RiskFlag, StablecoinInput } from "@/lib/types/stablecoin";

function level(value: number, medium: number, high: number): "low" | "medium" | "high" {
  if (value >= high) {
    return "high";
  }
  if (value >= medium) {
    return "medium";
  }
  return "low";
}

export function deriveRiskFlags(stablecoin: StablecoinInput): RiskFlag[] {
  const auditMissing = !stablecoin.independentAudit;
  const bankConcentration = stablecoin.bankConcentrationPct >= 55;
  const largeDepeg = stablecoin.depeg.maxDeviationPct >= 10;
  const algorithmicDesign = stablecoin.category === "algorithmic" || stablecoin.reserveMix.algorithmicComponent >= 0.4;
  const opaqueReserves =
    stablecoin.verifiableReservesPct < 80 ||
    stablecoin.proofOfReservesQuality < 60 ||
    stablecoin.reserveMix.unknownAssets > 0.2;
  const heavyDefiDependency = stablecoin.defiCollateralExposure >= 65 || stablecoin.protocolDependencyRisk >= 70;

  return [
    {
      key: "audit-missing",
      label: "Audit Missing",
      triggered: auditMissing,
      severity: auditMissing ? "high" : "low",
      detail: auditMissing ? "No independent audit currently available." : "Independent audit coverage present."
    },
    {
      key: "bank-concentration",
      label: "High Bank Concentration",
      triggered: bankConcentration,
      severity: level(stablecoin.bankConcentrationPct, 55, 70),
      detail: `${stablecoin.bankConcentrationPct.toFixed(0)}% of banking exposure concentrated in top relationships.`
    },
    {
      key: "large-depeg",
      label: "Large Historical Depeg",
      triggered: largeDepeg,
      severity: level(stablecoin.depeg.maxDeviationPct, 10, 20),
      detail: `Worst observed depeg: ${stablecoin.depeg.maxDeviationPct.toFixed(1)}%.`
    },
    {
      key: "algorithmic-design",
      label: "Algorithmic Design",
      triggered: algorithmicDesign,
      severity: algorithmicDesign ? "high" : "low",
      detail: `${(stablecoin.reserveMix.algorithmicComponent * 100).toFixed(0)}% algorithmic component in reserve design.`
    },
    {
      key: "opaque-reserves",
      label: "Opaque Reserves",
      triggered: opaqueReserves,
      severity: level(100 - stablecoin.verifiableReservesPct, 20, 35),
      detail: `${stablecoin.verifiableReservesPct.toFixed(0)}% reserves are verifiable with PoR quality ${stablecoin.proofOfReservesQuality.toFixed(0)}.`
    },
    {
      key: "defi-dependency",
      label: "Heavy DeFi Dependency",
      triggered: heavyDefiDependency,
      severity: level(Math.max(stablecoin.defiCollateralExposure, stablecoin.protocolDependencyRisk), 65, 80),
      detail: `DeFi exposure ${stablecoin.defiCollateralExposure.toFixed(0)}%, protocol dependency risk ${stablecoin.protocolDependencyRisk.toFixed(0)}.`
    }
  ];
}

export type RatingLetter = "AAA" | "AA" | "A" | "BBB" | "BB" | "B" | "Junk";

export type Trend = "up" | "down" | "stable";

export type ReserveAssetType =
  | "tBills"
  | "cash"
  | "repo"
  | "corporateBonds"
  | "unknownAssets"
  | "algorithmicComponent";

export type ReserveMix = Record<ReserveAssetType, number>;

export interface DepegMetrics {
  averageDeviationPct: number;
  maxDeviationPct: number;
  depegEvents: number;
  recoveryHours: number;
}

export interface StablecoinInput {
  name: string;
  ticker: string;
  category: "fiat-collateralized" | "crypto-collateralized" | "algorithmic" | "synthetic";
  price24h: number;
  pegDeviationPct24h: number;
  marketCapBillions: number;
  trend: Trend;
  reserveMix: ReserveMix;
  independentAudit: boolean;
  auditFrequencyPerYear: number;
  proofOfReservesQuality: number;
  onChainVerifiabilityPct: number;
  verifiableReservesPct: number;
  redemptionSpeedHours: number;
  redemptionCapacityPctOfMarketCapDaily: number;
  redemptionSuccessRatePct: number;
  redemptionsPausedHistorically: boolean;
  minimumRedemptionTooHigh: boolean;
  depeg: DepegMetrics;
  bankConcentrationPct: number;
  custodianConcentrationPct: number;
  jurisdictionRisk: number;
  regulatedStatus: number;
  legalClarity: number;
  issuerReputation: number;
  defiCollateralExposure: number;
  protocolDependencyRisk: number;
  leverageComposabilityRisk: number;
  reserveCompositionNotes: string;
  historicalScoreSeries: { date: string; score: number }[];
  historicalPriceSeries: { date: string; price: number; deviationPct: number }[];
}

export type FactorKey =
  | "reserveQuality"
  | "redemptionLiquidity"
  | "depegStability"
  | "transparency"
  | "counterpartyRisk"
  | "regulatoryRisk"
  | "contagionRisk";

export interface PenaltyItem {
  reason: string;
  points: number;
}

export interface FactorResult {
  key: FactorKey;
  label: string;
  weight: number;
  rawScore: number;
  adjustedScore: number;
  contribution: number;
  penalties: PenaltyItem[];
  details: string[];
}

export interface OverrideFlag {
  rule: string;
  triggered: boolean;
  cap: RatingLetter;
}

export type RiskFlagKey =
  | "audit-missing"
  | "bank-concentration"
  | "large-depeg"
  | "algorithmic-design"
  | "opaque-reserves"
  | "defi-dependency";

export interface RiskFlag {
  key: RiskFlagKey;
  label: string;
  triggered: boolean;
  severity: "low" | "medium" | "high";
  detail: string;
}

export interface StablecoinEvaluation {
  stablecoin: StablecoinInput;
  factors: FactorResult[];
  finalScore: number;
  initialRating: RatingLetter;
  finalRating: RatingLetter;
  overrideFlags: OverrideFlag[];
  riskFlags: RiskFlag[];
  explanation: string;
  trendDirection: Trend;
}

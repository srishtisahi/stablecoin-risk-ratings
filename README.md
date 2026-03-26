# Stablecoin Risk Ratings MVP

Institutional-style stablecoin credit dashboard built with Next.js App Router.
It applies a transparent weighted risk model, deterministic override rules, and explicit risk flags.

## What this app includes
- Homepage dashboard with cards, table, tabs, badges, and chart insights
- Stablecoin detail page with factor breakdowns, reserve composition, risk flags, and historical charts
- Compare page for side-by-side analysis of 2-4 stablecoins
- Dedicated methodology page documenting model logic and caveats
- Modular scoring engine and mock dataset designed for future real API integration

## Scoring model
Final Score:

`0.30 * Reserve Quality + 0.20 * Redemption Liquidity + 0.15 * Depeg Stability + 0.10 * Transparency + 0.10 * Counterparty Risk + 0.10 * Regulatory Risk + 0.05 * Contagion Risk`

Rating bands:
- `90-100 = AAA`
- `80-89 = AA`
- `70-79 = A`
- `60-69 = BBB`
- `50-59 = BB`
- `40-49 = B`
- `<40 = Junk`

Override caps:
- Algorithmic stablecoin max rating: `BB`
- Historical depeg `>20%` max rating: `B`
- Verifiable reserves `<80%` max rating: `BBB`

## Project structure
- `app/` routes (`/`, `/stablecoin/[ticker]`, `/compare`, `/methodology`)
- `components/` UI building blocks and chart/table surfaces
- `lib/scoring/` modular scoring functions and overrides
- `lib/data/` mock data + source placeholders
- `lib/types/` shared domain types

## Run locally
From `stablecoin-risk-ratings`:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Production build
```bash
npm run build
npm run start
```

## Where to plug in real APIs later
Current MVP uses `lib/data/stablecoins.ts` mock seeds. Replace or enrich this layer with connector modules:

- On-chain connectors (placeholder): Dune, Glassnode, Nansen, direct RPC/subgraph feeds
- Off-chain connectors (placeholder): issuer reserve reports, attestation reports, market price feeds, macro and regulatory data

Suggested integration points:
- `lib/data/stablecoins.ts`: replace static seeds with normalized fetched records
- `lib/data/index.ts`: add orchestration, caching, and fallback behavior
- `lib/scoring/*.ts`: keep deterministic scoring functions pure and feed them normalized inputs only

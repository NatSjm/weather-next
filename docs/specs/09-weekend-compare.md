---
capability: weekend-compare
title: Weekend Compare
status: proposed
order: 9
requires: [shell, city-search, forecast, comfort-score]
fr: [FR-COMPARE-01, FR-COMPARE-02, FR-COMPARE-03]
nfr: [NFR-A11Y-01, NFR-PERF-03, NFR-I18N-01]
tc: [TC-STACK-01, TC-PURE-01]
bc: [BC-PRIVACY-01, BC-BRAND-01]
---

## Overview

Allows pinning up to 3 cities and comparing their Saturday / Sunday forecasts
side-by-side. State lives in a client-side Zustand store (or React context) — no
server persistence (BC-PRIVACY-01). Promoted to MVP at Checkpoint 1.

## Acceptance criteria

- [ ] **FR-COMPARE-01** — A "Pin city" button appears on the active location header; clicking it adds the city to a pinned list (max 3). A chip row above the forecast grid shows all pinned cities with an × to unpin. If 3 are already pinned, the button is disabled with a tooltip.
- [ ] **FR-COMPARE-02** — A "Compare weekend" toggle (DS `Switch` or `Tabs`) switches the main content area to a 3-column comparison table. Each column shows, for Saturday and Sunday: hi / lo °C, precipitation probability %, comfort score badge. Columns for un-pinned slots are empty placeholders.
- [ ] **FR-COMPARE-03** — Each column header is sticky (CSS `position: sticky; top: 0`) and shows the city name + a "Make active" button that performs `router.replace` to set that city's `?lat&lon&name`.
- [ ] Pinned cities are stored in `sessionStorage` key `pinnedCities` as a JSON array of `GeoResult`; restored on page load.
- [ ] Each pinned city's forecast is fetched via the same `app/api/forecast/route.ts` route; responses are cached by `"lat,lon"` key (reuses `forecast` capability's cache).
- [ ] Compare view is accessible: table has `<caption>`, `<th scope="col">`, correct `aria-label` on buttons (NFR-A11Y-01).

## Contracts

```ts
// lib/compare/types.ts
export interface PinnedCity extends GeoResult {
  forecast?: ForecastData;   // loaded lazily when compare view opens
}

// lib/compare/store.ts  — framework-free pure logic (TC-PURE-01)
export interface CompareStore {
  pinned: PinnedCity[];
  pin(city: GeoResult): void;
  unpin(id: number): void;
  canPin(): boolean;   // pinned.length < 3
}
```

```ts
// components/compare/PinnedChips.tsx     — chip row
// components/compare/CompareToggle.tsx   — Switch/Tabs to enter compare view
// components/compare/CompareTable.tsx    — the 3-column weekend table
// components/compare/CompareColumn.tsx   — single city column
```

## File plan

| Action | Path |
|--------|------|
| create | `lib/compare/types.ts` |
| create | `lib/compare/store.ts` — pure state logic |
| create | `lib/compare/index.ts` |
| create | `components/compare/usePinnedCities.ts` — client hook, wraps store + sessionStorage |
| create | `components/compare/PinnedChips.tsx` |
| create | `components/compare/CompareToggle.tsx` |
| create | `components/compare/CompareTable.tsx` |
| create | `components/compare/CompareColumn.tsx` |
| create | `components/compare/index.ts` |
| edit   | `app/page.tsx` — render `<PinnedChips>`, `<CompareToggle>`, conditionally `<CompareTable>` |
| edit   | `lib/i18n/uk.ts` + `en.ts` — add `compare.*` strings |

## Tests

```ts
// lib/compare/__tests__/store.test.ts
// - pin adds city; max 3 enforced
// - unpin removes by id
// - canPin() returns false at capacity
// - pinning duplicate id is idempotent (or rejected — define behaviour)
```

## Out of scope

- Persistent server-side pinned list (BC-PRIVACY-01)
- Comparing more than 3 cities
- Comparing non-weekend days

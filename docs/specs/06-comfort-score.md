---
capability: comfort-score
title: Comfort Score
status: proposed
order: 6
requires: [forecast]
fr: [FR-COMFORT-01, FR-COMFORT-02, FR-COMFORT-03, FR-COMFORT-04, FR-COMFORT-05]
nfr: [NFR-A11Y-01, NFR-A11Y-02, NFR-I18N-01]
tc: [TC-PURE-01, TC-STACK-05]
bc: [BC-BRAND-01]
---

## Overview

A pure scoring function that converts a day's weather variables into a 0–100
comfort score plus a Ukrainian rationale sentence. Scores are displayed as
coloured badges on each day card, and the upcoming weekend average is highlighted
at the top of the forecast grid.

## Acceptance criteria

- [ ] **FR-COMFORT-01** — `comfortScore(daily: DailyForecast): ComfortResult` is a pure function in `lib/scoring/comfort.ts`; no imports from `next/*`, `react`, or DOM.
- [ ] **FR-COMFORT-02** — Inputs used: `feelsLikeMax`, `precipProbability`, `windSpeed`, `cloudCover`, `uvIndex`. No other variables.
- [ ] **FR-COMFORT-03** — `rationale` is a single sentence in Ukrainian, ≤ 80 characters, no emojis.
- [ ] **FR-COMFORT-04** — `ComfortBadge` DS component renders the score with colour:
  - green (`--comfort-good-*`) when `value ≥ 70`
  - yellow (`--comfort-fair-*`) when `40 ≤ value < 70`
  - red (`--comfort-poor-*`) when `value < 40`
- [ ] **FR-COMFORT-05** — `WeekendHighlight` component computes Sat + Sun average from the 7-day array and renders it prominently above the day cards. Uses the location's local dates (derived from `DailyForecast.date` strings — no `Date.now()` comparison).

## Contracts

```ts
// lib/scoring/comfort.ts
export interface ComfortResult {
  value: number;      // 0..100, integer
  rationale: string;  // Ukrainian, ≤ 80 chars, no emojis
}

export function comfortScore(daily: DailyForecast): ComfortResult;

// Scoring algorithm (reference — agent may refine weights):
// base = 100
// − penalty if feelsLike < 10°C or > 32°C  (up to −30)
// − penalty per 10% precipProbability above 30%  (up to −25)
// − penalty per 10 km/h wind above 20  (up to −20)
// − penalty per 20% cloudCover above 60%  (up to −10)
// − penalty if uvIndex > 7  (up to −15)
// value = clamp(base − Σpenalties, 0, 100)

// lib/scoring/weekendScore.ts
export function weekendScore(daily: DailyForecast[]): {
  saturday: ComfortResult | null;
  sunday: ComfortResult | null;
  average: number | null;
};
```

## File plan

| Action | Path |
|--------|------|
| create | `lib/scoring/comfort.ts` |
| create | `lib/scoring/weekendScore.ts` |
| create | `lib/scoring/index.ts` |
| create | `components/forecast/WeekendHighlight.tsx` |
| edit   | `components/forecast/ForecastGrid.tsx` — compute + pass `ComfortResult` to each `DayCard`, render `<WeekendHighlight>` above cards |
| edit   | `lib/i18n/uk.ts` + `en.ts` — add `comfort.weekendTitle` string |

## Tests

```ts
// lib/scoring/__tests__/comfort.test.ts
// - perfect-weather inputs → score ≥ 90
// - storm inputs (heavy rain + gale + UV 10) → score < 30
// - rationale length ≤ 80 chars
// - rationale contains no emoji codepoints
// - return value is integer in [0, 100]

// lib/scoring/__tests__/weekendScore.test.ts
// - correctly identifies Sat/Sun by weekday from date string
// - returns null when no Sat or Sun in array
// - average is mean of non-null scores
```

## Out of scope

- User-adjustable scoring weights
- Scores for non-daily granularities

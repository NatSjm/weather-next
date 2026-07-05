---
capability: forecast
title: 7-Day Forecast
status: proposed
order: 5
requires: [shell, city-search]
fr: [FR-FORECAST-01, FR-FORECAST-02, FR-FORECAST-03, FR-FORECAST-04, FR-FORECAST-05]
nfr: [NFR-PERF-01, NFR-PERF-03, NFR-COST-01, NFR-A11Y-01, NFR-I18N-01]
tc: [TC-STACK-01, TC-STACK-03, TC-DATA-01, TC-PURE-01]
bc: [BC-BRAND-01]
---

## Overview

Core weather data display: 7 day cards, a 48-hour hourly line chart (Recharts),
and today's sunrise/sunset. Data is fetched via a Route Handler and cached in
memory per location until the location changes.

## Acceptance criteria

- [ ] **FR-FORECAST-01** — When `?lat` + `?lon` are present in the URL, fetch 7-day daily forecast from Open-Meteo via `app/api/forecast/route.ts`. Show a loading skeleton during fetch.
- [ ] **FR-FORECAST-02** — Render 7 `DayCard` DS components: weekday name (Ukrainian via `Intl`), hi/lo °C (`.tnum`), `ConditionIcon`, precipitation probability `%`, wind speed `км/год`.
- [ ] **FR-FORECAST-03** — Render a Recharts `LineChart` of hourly temperature for the next 48 h. Axes labelled; tooltip shows time + °C. Responsive via `ResponsiveContainer`.
- [ ] **FR-FORECAST-04** — Below the hourly chart, display today's `sunrise` and `sunset` times (formatted `HH:MM`) as muted small text.
- [ ] **FR-FORECAST-05** — The last successful fetch is cached in a module-level `Map<string, ForecastData>` keyed by `"lat,lon"`. Cache is replaced (not accumulated) on each new location; cleared on location change.
- [ ] Open-Meteo is called server-side only; the raw API URL never appears in the client bundle as a callable endpoint (TC-DATA-01).
- [ ] All text strings from `lib/i18n/` (NFR-I18N-01).

## Contracts

```ts
// lib/weather/types.ts
export interface DailyForecast {
  date: string;          // ISO date "YYYY-MM-DD"
  weekday: string;       // "Субота" — pre-formatted Ukrainian
  tempMax: number;       // °C
  tempMin: number;       // °C
  feelsLikeMax: number;
  feelsLikeMin: number;
  precipProbability: number;   // 0-100
  windSpeed: number;           // km/h
  cloudCover: number;          // 0-100
  uvIndex: number;
  weatherCode: number;   // WMO code
  sunrise: string;       // ISO datetime
  sunset: string;        // ISO datetime
}

export interface HourlyPoint {
  time: string;          // ISO datetime
  temperature: number;   // °C
}

export interface ForecastData {
  daily: DailyForecast[];      // length 7
  hourly: HourlyPoint[];       // next 48 entries
  timezone: string;
}

// lib/weather/fetchForecast.ts  — server-side, no DOM
export async function fetchForecast(lat: number, lon: number): Promise<ForecastData>;

// lib/weather/weatherLabel.ts  — pure
export function weatherLabel(wmoCode: number): string;  // Ukrainian label

// lib/weather/index.ts
```

```ts
// app/api/forecast/route.ts
// GET ?lat=50.45&lon=30.52  →  JSON: ForecastData
```

## File plan

| Action | Path |
|--------|------|
| create | `lib/weather/types.ts` |
| create | `lib/weather/fetchForecast.ts` |
| create | `lib/weather/weatherLabel.ts` |
| create | `lib/weather/index.ts` |
| create | `app/api/forecast/route.ts` |
| create | `components/forecast/ForecastGrid.tsx` — 7 × DayCard layout |
| create | `components/forecast/HourlyChart.tsx` — Recharts LineChart, client component |
| create | `components/forecast/SunriseSunset.tsx` |
| create | `components/forecast/ForecastSkeleton.tsx` |
| create | `components/forecast/index.ts` |
| edit   | `app/page.tsx` — render `<ForecastGrid>` when location active |
| edit   | `lib/i18n/uk.ts` + `en.ts` — add `forecast.*` strings |

## Tests

```ts
// lib/weather/__tests__/fetchForecast.test.ts — mock fetch, validate shape
// lib/weather/__tests__/weatherLabel.test.ts  — WMO codes → Ukrainian strings
```

## Out of scope

- Extended range beyond 7 days
- Historical data
- Server-side rendering of forecast (client-fetches after hydration is fine)

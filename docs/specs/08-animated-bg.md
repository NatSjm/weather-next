---
capability: animated-bg
title: Animated Background
status: proposed
order: 8
requires: [shell, forecast]
fr: [FR-ANIM-01, FR-ANIM-02, FR-ANIM-03, FR-ANIM-04]
nfr: [NFR-PERF-02, NFR-PERF-03, NFR-A11Y-01]
tc: [TC-STACK-01, TC-STACK-02, TC-PURE-01]
bc: [BC-BRAND-01]
---

## Overview

A purely decorative full-screen background that reflects the current weather
condition (day/night, rain, snow, clouds). Rendered as an absolutely-positioned
layer behind all content; pointer-events disabled. Respects
`prefers-reduced-motion` by collapsing to a static gradient.

## Acceptance criteria

- [ ] **FR-ANIM-01** — Background layer switches between four visual states based on weather data:
  - `clear-day` / `clear-night` — linear gradient sky
  - `rain` — falling rain particles (CSS animation or canvas)
  - `snow` — falling snow particles
  - `cloudy` — drifting cloud shapes
  - Derived from today's `weatherCode` (WMO) in `ForecastData`.
- [ ] **FR-ANIM-02** — Day vs night determined by comparing current UTC time against today's `sunrise` / `sunset` from `ForecastData` — **not** `Date.now()` vs local clock (FR-ANIM-02).
- [ ] **FR-ANIM-03** — When `prefers-reduced-motion: reduce` is active, render a static gradient only. All `--dur-*` tokens already collapse to `0ms` via `globals.css`; animated particles must also be skipped via a `useReducedMotion` hook.
- [ ] **FR-ANIM-04** — Background element has `pointer-events: none` and `aria-hidden="true"`. It must never intercept clicks on map, cards, or inputs.
- [ ] Background is a client component; during SSR it renders a neutral gradient class (no JS needed for static fallback).
- [ ] Performance: particle count scales with `window.devicePixelRatio` and is capped (≤ 80 rain, ≤ 60 snow, ≤ 5 cloud shapes) to preserve NFR-PERF-02.

## Contracts

```ts
// lib/weather/conditionFromCode.ts  — pure
export type WeatherCondition = "clear-day" | "clear-night" | "rain" | "snow" | "cloudy";

export function conditionFromCode(
  wmoCode: number,
  sunrise: string,   // ISO datetime
  sunset: string,    // ISO datetime
  nowUtc: string,    // ISO datetime — injected for testability
): WeatherCondition;

// lib/hooks/useReducedMotion.ts  — client hook
export function useReducedMotion(): boolean;
```

```ts
// components/background/AnimatedBackground.tsx  — "use client"
// Props:
interface AnimatedBackgroundProps {
  condition: WeatherCondition;
}
```

## File plan

| Action | Path |
|--------|------|
| create | `lib/weather/conditionFromCode.ts` |
| create | `lib/hooks/useReducedMotion.ts` |
| create | `components/background/AnimatedBackground.tsx` |
| create | `components/background/particles/RainLayer.tsx` |
| create | `components/background/particles/SnowLayer.tsx` |
| create | `components/background/particles/CloudLayer.tsx` |
| create | `components/background/GradientLayer.tsx` — static gradient, SSR-safe |
| create | `components/background/index.ts` |
| edit   | `app/layout.tsx` or `app/page.tsx` — render `<AnimatedBackground>` before `<main>`, absolutely positioned |
| edit   | `lib/weather/conditionFromCode.ts` — add to `lib/weather/index.ts` export |

## Tests

```ts
// lib/weather/__tests__/conditionFromCode.test.ts
// - clear code + time between sunrise/sunset → "clear-day"
// - clear code + time after sunset → "clear-night"
// - rain WMO codes → "rain"
// - snow WMO codes → "snow"
// - overcast codes → "cloudy"
```

## Out of scope

- Wind animation layer
- Thunderstorm lightning flashes
- Fog / mist visual (map to "cloudy" in MVP)

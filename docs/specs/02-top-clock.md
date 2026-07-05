---
capability: top-clock
title: Top Clock
status: proposed
order: 2
requires: [shell]
fr: [FR-CLOCK-01]
nfr: [NFR-A11Y-01, NFR-OBS-01]
tc: [TC-STACK-01, TC-PURE-01]
bc: [BC-BRAND-01]
---

## Overview

A compact, live-updating local-time clock displayed in the top bar. The clock
ticks every second via a client-side interval. It uses the existing `Clock`
design-system component from `components/ds/weather/Clock.tsx`.

## Acceptance criteria

- [ ] **FR-CLOCK-01** — Header displays current local time that updates every second while the page is open.
- [ ] Clock uses the `Clock` DS component (`role="timer"`, `aria-live="off"` already built in — do not re-implement).
- [ ] Time formatted as `HH:MM:SS` using 24-hour notation; font `var(--font-mono)` + `.tnum`.
- [ ] No memory leaks: interval is cleared on component unmount (`useEffect` cleanup).
- [ ] Console stays silent at runtime (NFR-OBS-01).

## Contracts

```ts
// components/ds/weather/Clock.tsx  — already exists, do not modify
// Props reference:
// <Clock />   — renders current local time, self-ticking
```

## File plan

| Action | Path |
|--------|------|
| edit   | `components/shell/TopBar.tsx` — import and render `<Clock />` in the right slot |

> No new files needed — the DS `Clock` component handles all behaviour.

## Out of scope

- Location-aware timezone display (only local browser time in MVP)

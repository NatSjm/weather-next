---
capability: bottom-jokes
title: Footer Jokes
status: proposed
order: 4
requires: [shell]
fr: [FR-JOKES-01]
nfr: [NFR-OBS-01, NFR-I18N-01]
tc: [TC-PURE-01]
bc: [BC-PRIVACY-01, BC-BRAND-01, BC-BRAND-02]
---

## Overview

A static footer that shows a deterministic Ukrainian weather-themed joke plus
mandatory attribution links for Open-Meteo and OpenStreetMap. No external API
calls, no randomness at runtime — the joke is selected by a pure hash of the
current UTC date so it changes daily and is reproducible.

## Acceptance criteria

- [ ] **FR-JOKES-01** — Footer shows a Ukrainian weather-themed joke. Selection is deterministic: `jokeOfTheDay(dateStr: string): string` hashes `dateStr` (ISO date) to an index into a static array; same date → same joke every render.
- [ ] Footer contains attribution links (BC-BRAND-02):
  - "Open-Meteo" → `https://open-meteo.com`
  - "OpenStreetMap contributors" → `https://www.openstreetmap.org/copyright`
  - Both open in a new tab with `rel="noopener noreferrer"`.
- [ ] No external API calls, no tracking, no cookies (BC-PRIVACY-01).
- [ ] Joke text ≤ 120 chars; tone calm, no exclamation marks (BC-BRAND-01).
- [ ] At least 14 jokes in the static array (two weeks without repeat).

## Contracts

```ts
// lib/jokes/jokes.ts
export const JOKES: readonly string[];   // ≥ 14 Ukrainian weather jokes

// lib/jokes/jokeOfTheDay.ts
export function jokeOfTheDay(isoDate: string): string;
// Pure: deterministic hash of isoDate → JOKES[index]
// Testable without DOM or Next.js imports (TC-PURE-01)
```

## File plan

| Action | Path |
|--------|------|
| create | `lib/jokes/jokes.ts` — static joke array |
| create | `lib/jokes/jokeOfTheDay.ts` — pure selector |
| create | `lib/jokes/index.ts` |
| create | `components/shell/Footer.tsx` — renders joke + attribution |
| edit   | `app/layout.tsx` — render `<Footer />` below `<main>` |
| edit   | `lib/i18n/uk.ts` + `en.ts` — add `footer.attribution` strings |

## Tests

```ts
// lib/jokes/__tests__/jokeOfTheDay.test.ts
// - same date always returns same joke
// - different dates may return different jokes
// - returned string is always a member of JOKES
```

## Out of scope

- Server-side joke personalisation
- Animated or interactive jokes

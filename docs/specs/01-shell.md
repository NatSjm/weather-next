---
capability: shell
title: Shell & Navigation
status: proposed
order: 1
requires: []
fr: [FR-SHELL-01, FR-SHELL-02, FR-SHELL-03]
nfr: [NFR-A11Y-01, NFR-A11Y-02, NFR-PERF-01, NFR-I18N-01]
tc: [TC-STACK-01, TC-STACK-02]
bc: [BC-BRAND-01, BC-PRIVACY-01]
---

## Overview

The outermost skeleton of the app: a persistent top bar and a responsive main
content area. This capability ships the visual frame that every other capability
renders inside. Nothing else can be built until the shell exists.

## Acceptance criteria

- [ ] **FR-SHELL-01** — Top bar renders: logo mark + wordmark (SVGs from `public/`), theme toggle (`Switch`), and a slot for the clock (populated by `top-clock`).
- [ ] **FR-SHELL-02** — Layout is single-column < 768 px, two-column 768–1279 px, three-column ≥ 1280 px. Breakpoints use Tailwind responsive prefixes; column widths via CSS custom properties.
- [ ] **FR-SHELL-03** — When no location is active (`?lat` absent from URL), render an empty-state hero: centred heading + sub-heading (strings from `lib/i18n/`) and the city search input prominently placed. The forecast / map / background panels are hidden.
- [ ] Theme toggle writes `data-theme="dark"` to `<html>` and persists choice in `localStorage` key `theme`. No cookies (BC-PRIVACY-03).
- [ ] All interactive elements have visible `:focus-visible` rings (NFR-A11Y-01).
- [ ] All UI strings sourced from `lib/i18n/uk.ts` with `lib/i18n/en.ts` fallback (NFR-I18N-01).

## Contracts

```ts
// lib/i18n/types.ts
export interface I18nStrings {
  heroHeading: string;        // "Надворі"
  heroSubheading: string;     // "Оберіть місто, щоб побачити прогноз"
  themeToggleLabel: string;
  // … extended by each capability
}
```

```ts
// lib/i18n/uk.ts  — Ukrainian (primary)
// lib/i18n/en.ts  — English (fallback)
// Both export a const satisfying I18nStrings.
```

## File plan

| Action | Path |
|--------|------|
| create | `lib/i18n/types.ts` |
| create | `lib/i18n/uk.ts` |
| create | `lib/i18n/en.ts` |
| edit   | `app/layout.tsx` — wrap with `<html data-theme>`, import globals, render `<TopBar>` + `<main>` |
| edit   | `app/page.tsx` — read `searchParams`, branch empty-state vs content layout |
| create | `components/shell/TopBar.tsx` |
| create | `components/shell/EmptyState.tsx` |
| create | `components/shell/ThemeToggle.tsx` — client component, reads/writes `localStorage` |
| create | `components/shell/index.ts` — barrel |

## Out of scope

- Clock rendering (see `02-top-clock`)
- City search input logic (see `03-city-search`)
- Footer (see `04-bottom-jokes`)

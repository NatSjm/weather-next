---
capability: city-search
title: City Search
status: proposed
order: 3
requires: [shell]
fr: [FR-SEARCH-01, FR-SEARCH-02, FR-SEARCH-03, FR-SEARCH-04, FR-SEARCH-05]
nfr: [NFR-A11Y-01, NFR-PERF-01, NFR-COST-01, NFR-I18N-01]
tc: [TC-STACK-01, TC-STACK-03, TC-DATA-01, TC-PURE-01]
bc: [BC-PRIVACY-01, BC-PRIVACY-02]
---

## Overview

A debounced city-name search backed by the Open-Meteo Geocoding API. Selecting a
result writes `?lat=&lon=&name=` to the URL, which drives all downstream
capabilities (forecast, map, background). This is the primary way users set an
active location.

## Acceptance criteria

- [ ] **FR-SEARCH-01** — `Input` component with 300 ms debounce calls the geocoding API; suggestions appear in a dropdown list beneath.
- [ ] **FR-SEARCH-02** — Each suggestion row renders: flag emoji (if `country_code` present), city name, admin region, country — using the `CityResult` DS component.
- [ ] **FR-SEARCH-03** — Clicking/keyboard-selecting a suggestion performs a shallow `router.replace` to `?lat={latitude}&lon={longitude}&name={name}` (URL-encoded). No full navigation.
- [ ] **FR-SEARCH-04** — When exactly one suggestion exists and the user presses `Enter`, that suggestion is auto-selected.
- [ ] **FR-SEARCH-05** — When the API returns an empty results array, render the i18n string `search.nothingFound` inline below the input; no toast / no modal.
- [ ] Geocoding API is called via a Next.js Route Handler (`app/api/geocode/route.ts`) — never directly from the client bundle (TC-DATA-01).
- [ ] "Use my location" button calls `navigator.geolocation.getCurrentPosition` only on click (BC-PRIVACY-02); on success, reverse-geocodes via `app/api/reverse-geocode/route.ts` and sets the URL.
- [ ] Keyboard navigation: `ArrowDown` / `ArrowUp` moves focus through suggestions; `Escape` closes dropdown.
- [ ] `aria-expanded`, `aria-activedescendant`, `role="listbox"` / `role="option"` wired up (NFR-A11Y-01).

## Contracts

```ts
// lib/geo/types.ts
export interface GeoResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  country_code: string;   // ISO 3166-1 alpha-2
  admin1?: string;        // region / oblast
}

// lib/geo/flagEmoji.ts
export function flagEmoji(countryCode: string): string;
// Pure: converts "UA" → "🇺🇦"

// lib/geo/geocode.ts  — server-side helper (TC-PURE-01 applies: no DOM)
export async function geocodeCity(query: string): Promise<GeoResult[]>;

// lib/geo/reverseGeocode.ts
export async function reverseGeocode(lat: number, lon: number): Promise<GeoResult | null>;
```

```ts
// app/api/geocode/route.ts
// GET ?q=Kyiv  → JSON: GeoResult[]

// app/api/reverse-geocode/route.ts
// GET ?lat=50.45&lon=30.52  → JSON: GeoResult | null
```

## File plan

| Action | Path |
|--------|------|
| create | `lib/geo/types.ts` |
| create | `lib/geo/flagEmoji.ts` |
| create | `lib/geo/geocode.ts` |
| create | `lib/geo/reverseGeocode.ts` |
| create | `lib/geo/index.ts` |
| create | `app/api/geocode/route.ts` |
| create | `app/api/reverse-geocode/route.ts` |
| create | `components/search/CitySearch.tsx` — client component, owns dropdown state |
| create | `components/search/index.ts` |
| edit   | `components/shell/EmptyState.tsx` — embed `<CitySearch />` |
| edit   | `app/page.tsx` — also render `<CitySearch />` in top-bar slot when location active |
| edit   | `lib/i18n/uk.ts` + `en.ts` — add `search.*` strings |

## Out of scope

- Saved / recent searches
- Geolocation on page load (BC-PRIVACY-02 prohibits this)

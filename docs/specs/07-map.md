---
capability: map
title: Interactive Map
status: proposed
order: 7
requires: [shell, city-search]
fr: [FR-MAP-01, FR-MAP-02, FR-MAP-03, FR-MAP-04, FR-MAP-05]
nfr: [NFR-PERF-03, NFR-A11Y-01, NFR-COST-01]
tc: [TC-STACK-01, TC-STACK-04, TC-MAP-01, TC-DATA-01]
bc: [BC-PRIVACY-01, BC-BRAND-02]
---

## Overview

An OSM-tiled Leaflet map, rendered client-only, that shows the active location
and lets users click anywhere to set a new location via reverse-geocoding. The
map is loaded with `dynamic({ ssr: false })` to avoid Leaflet's DOM dependency
during SSR.

## Acceptance criteria

- [ ] **FR-MAP-01** — Map renders OSM tiles via `react-leaflet`, centred on `[lat, lon]` from URL params at zoom 11. Panning and zooming work.
- [ ] **FR-MAP-02** — A `Marker` at `[lat, lon]` has a `Popup` displaying the city name from `?name=`.
- [ ] **FR-MAP-03** — Clicking anywhere on the map calls `app/api/reverse-geocode/route.ts`, then performs `router.replace` to update `?lat`, `?lon`, `?name`. A brief loading indicator appears on the map while the reverse-geocode is in flight.
- [ ] **FR-MAP-04** — Leaflet's built-in attribution reads "© OpenStreetMap contributors" and is positioned bottom-right. The attribution **must not** be removed or hidden (TC-MAP-01).
- [ ] **FR-MAP-05** — The map is imported via `next/dynamic` with `{ ssr: false }`. During SSR, a `MapSkeleton` component of identical `width × height` is rendered instead.
- [ ] OSM tiles fetched over HTTPS with correct `Referer` header set by the browser (TC-MAP-01).
- [ ] No Leaflet icon path issues: default marker icons resolved using `leaflet/dist/images` import or a custom icon.
- [ ] Map container uses `pointer-events: auto` (unlike the animated background).

## Contracts

```ts
// components/map/WeatherMap.tsx  — client component (top of file: "use client")
// Props:
interface WeatherMapProps {
  lat: number;
  lon: number;
  cityName: string;
}

// components/map/MapSkeleton.tsx  — server-safe skeleton
// Same className/height as WeatherMap for zero layout shift (FR-MAP-05)
```

```ts
// Dynamic import in app/page.tsx or a wrapper:
const WeatherMap = dynamic(() => import("@/components/map/WeatherMap"), {
  ssr: false,
  loading: () => <MapSkeleton />,
});
```

## File plan

| Action | Path |
|--------|------|
| create | `components/map/WeatherMap.tsx` — react-leaflet map, click handler |
| create | `components/map/MapSkeleton.tsx` — SSR placeholder |
| create | `components/map/index.ts` |
| edit   | `app/page.tsx` — dynamic-import map, pass lat/lon/name from searchParams |
| edit   | `lib/geo/reverseGeocode.ts` — already created in `city-search`; verify it handles Leaflet `LatLng` format |
| edit   | `package.json` *(if needed)* — ensure `leaflet`, `react-leaflet`, `@types/leaflet` are listed |

## Tests

> Map integration cannot be unit-tested without a DOM. Verify manually via
> MCP chrome-devtools recording (TC-STACK-05). Confirm:
> - Tiles load over HTTPS
> - Click → URL update → forecast re-fetch

## Out of scope

- Custom map styles / dark-mode tiles
- Clustering of multiple markers
- Offline tile caching

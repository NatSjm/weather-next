## Why

The project has formal requirements and ordered capability specs, but implementation has not started. Delivering the shell first is required to provide the responsive app frame, empty-state UX, and theming baseline that every subsequent capability depends on.

## What Changes

- Implement the first capability from the ordered spec plan: Shell & Navigation.
- Add the top-level layout frame with top bar, responsive main content regions, and first-load empty state behavior.
- Add Ukrainian-first i18n string scaffolding with English fallback for shell-visible copy.
- Add a client-side theme toggle that persists to `localStorage` and sets `data-theme` on the root element without cookies.
- Keep forecast, map, animated background, and other downstream capabilities hidden or placeholdered until location selection exists.

## Capabilities

### New Capabilities
- `shell`: Base app shell and navigation frame including top bar, responsive layout, and empty-state hero.

### Modified Capabilities
- None.

## Impact

- Affected files and areas: `app/layout.tsx`, `app/page.tsx`, new `components/shell/*`, new `lib/i18n/*`, and global styling/token usage.
- UX impact: introduces the first complete visual frame and mobile/tablet/desktop layout behavior.
- Dependency impact: unblocks top-clock, city-search, and all downstream capabilities defined in `docs/specs/00-index.md`.
- API/data impact: no new external APIs yet; URL and fetch contracts remain for subsequent capabilities.

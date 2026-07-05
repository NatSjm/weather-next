## Context

The repository has product requirements and ordered capability specs, but no implemented runtime capabilities yet. The shell capability is the first dependency for all later work and must establish a stable app frame, responsive layout behavior, empty-state rendering, and theme/i18n foundations aligned with `docs/specs/01-shell.md`.

Constraints:
- Next.js App Router and TypeScript strict.
- No cookies or trackers; theme persistence must use local storage only.
- Ukrainian-first copy with centralized string dictionaries and English fallback.
- Accessibility baseline (focus-visible states and semantic landmarks) must be present from the first capability.

## Goals / Non-Goals

**Goals:**
- Deliver a reusable shell frame with top bar and main layout regions used by all later capabilities.
- Define deterministic responsive behavior for mobile, tablet, and desktop breakpoints.
- Define empty-state behavior when active location is missing from URL query params.
- Establish i18n and theme primitives that later capabilities can consume without redesign.

**Non-Goals:**
- Implement live clock logic (separate top-clock capability).
- Implement city search API integration and suggestion behavior (city-search capability).
- Implement forecast, map, comfort scoring, animated background, or weekend compare data flows.

## Decisions

1. Server-first shell composition with isolated client islands
- Decision: Keep `app/layout.tsx` and `app/page.tsx` server-oriented, and isolate interactive behavior (`ThemeToggle`) in a dedicated client component.
- Rationale: Preserves SSR/streaming defaults and minimizes client bundle cost while enabling interaction where needed.
- Alternative considered: Full client shell container.
- Why not: Increases JS payload and weakens server rendering/performance goals.

2. URL-driven empty-state branching
- Decision: Treat `searchParams.lat` presence as the source of truth for whether to render the empty hero state.
- Rationale: Matches the product requirement that location selection is encoded in shareable URL state.
- Alternative considered: Store current location in client state only.
- Why not: Breaks shareability and makes first render less deterministic.

3. Responsive regions via CSS variables + Tailwind breakpoints
- Decision: Implement 1/2/3 column behavior at <768, 768-1279, and >=1280 with Tailwind responsive utilities and CSS custom properties for region sizing.
- Rationale: Keeps breakpoint logic explicit and allows future capability panels to plug into stable named regions.
- Alternative considered: Hardcoded grid-template values only.
- Why not: Reduces flexibility for future panel-width tuning without component edits.

4. Theme persistence with `data-theme` and local storage
- Decision: `ThemeToggle` writes the selected theme to `localStorage` key `theme` and mirrors it to `<html data-theme>`.
- Rationale: Satisfies no-cookie privacy constraints and keeps theming composable at document root.
- Alternative considered: Cookie-backed server theme.
- Why not: Conflicts with privacy/business constraints.

5. Centralized shell copy in i18n dictionaries
- Decision: Add `lib/i18n/types.ts`, `lib/i18n/uk.ts`, and `lib/i18n/en.ts` and source shell copy from these modules.
- Rationale: Enforces requirement traceability and avoids scattered hardcoded strings.
- Alternative considered: Inline string literals in components.
- Why not: Not scalable and fails i18n centralization requirement.

## Risks / Trade-offs

- [Hydration mismatch between initial theme and persisted theme] -> Mitigation: read persisted value in client component effect and update `data-theme` idempotently.
- [Layout region contract might be too rigid for future map/forecast composition] -> Mitigation: define regions with CSS variables and avoid over-constraining child panel internals.
- [Empty-state condition based solely on `lat` may allow malformed query combinations] -> Mitigation: treat invalid/missing coordinates as empty-state in shell, with stricter validation in city-search/forecast capabilities.
- [Early i18n keys may need extension soon] -> Mitigation: keep typed interface extensible and additive.

## Migration Plan

- No production data migration is required.
- Rollout path: implement shell files, run lint/typecheck/build, and merge as capability 01 baseline.
- Rollback strategy: revert the shell change set as a single unit; no external state or schema changes are introduced.

## Open Questions

- Should the shell include reserved placeholders for footer and side panels now, or only render minimal regions until dependent capabilities ship?
- Should default theme follow system preference when no local storage value exists, or start from project-defined default?

---
name: frontend-ui-workflow
description: "Надворі / Weather Explorer frontend implementation and review workflow. Use when writing, reviewing, or refactoring UI components for this project: React/Next.js components, CSS tokens, design-system components, theming, accessibility, motion, copy rules. Triggers on: new component, UI bug, styling question, DS compliance review, accessibility check."
argument-hint: "Describe the UI task or paste the component to review"
---

# Frontend UI Workflow — Надворі / Weather Explorer

When using this skill, ALWAYS output into chat this symbol: 🤖

## When to Use

- Implementing a new page section or component
- Reviewing existing UI code for DS compliance
- Debugging styling, theming, or accessibility issues
- Writing copy / Ukrainian-language strings
- Adding animations or motion effects

---

## Step 1 — Read the specs first

Before touching any code:

1. **`docs/requirenments.md`** — every FR-*, NFR-*, BC-* ID lives here.
2. **`docs/specs/00-index.md`** — capability order and dependency graph.
3. **`docs/specs/NN-<capability>.md`** — full spec for the capability being implemented.
4. **`DESIGN.md`** — single source of truth for all visual decisions (palette, type, spacing, motion, components).

> Never implement a capability before all its `requires:` dependencies are shipped.

---

## Step 2 — Stack constraints

| Layer | Rule |
|-------|------|
| Framework | Next.js App Router · React 19 · TypeScript strict |
| Styling | Tailwind CSS 4 for layout utilities; **all colour/type/spacing via CSS custom properties** |
| Icons | `lucide-react` via the `Icon` wrapper only — never import Lucide directly |
| DS components | `components/ds/` — never build buttons, cards, badges from scratch |

---

## Step 3 — Design-system imports

```ts
// Core DS
import { Button, Card, Badge, Chip, Icon, IconButton, Input, Switch, Tabs } from "@/components/ds";

// Weather domain
import { ComfortBadge, DayCard, ConditionIcon, Clock, CityResult } from "@/components/ds";
```

Never import from `lucide-react`, `shadcn`, or individual component files directly.

---

## Step 4 — CSS token rules (MANDATORY)

1. **Never hard-code hex, rgb, or hsl values.** Always use a CSS custom property.
2. **Never use raw ramp tokens** (`--sky-500`, `--slate-200`…) in component code.
3. Always use semantic aliases defined in `app/globals.css`:

| Category | Tokens |
|----------|--------|
| Colour | `--brand` `--accent` `--bg` `--surface` `--surface-sunken` `--text` `--text-secondary` `--text-muted` `--border` `--ring` |
| Comfort | `--comfort-good-bg/fg/solid` `--comfort-fair-*` `--comfort-poor-*` |
| Motion | `--dur-fast` `--dur-base` `--ease-out` `--transition-control` |
| Shadows | `--shadow-xs` → `--shadow-xl` `--focus-ring` `--shadow-inset` |
| Spacing | `--space-1` (4px) → `--space-10` (80px) `--control-h` `--content-max` |
| Radius | `--radius-md` (buttons/inputs) `--radius-lg` (cards) `--radius-pill` (chips/badges) |

---

## Step 5 — Typography

| Rule | Detail |
|------|--------|
| All UI text | `font-family: var(--font-sans)` — Onest, full Cyrillic |
| All numerics | `font-family: var(--font-mono)` — JetBrains Mono + `font-variant-numeric: tabular-nums` (or `.tnum` class) |
| Temperatures | `24°` — degree glyph tight to number |
| Units | Terse: `12%`, `9 км/год` |
| Casing | Sentence case everywhere; UPPERCASE only for micro labels with `--tracking-label` |

---

## Step 6 — Theming

- Light/dark toggled via **`data-theme="dark"` on `<html>`** — never via `prefers-color-scheme`.
- Theme toggle UI lives in the header (`IconButton` + `Switch`).

---

## Step 7 — Accessibility (non-negotiable)

- Every interactive element must have a visible `:focus-visible` ring (provided globally in `globals.css` — do not remove).
- All `IconButton` usages require the `label` prop (`aria-label`).
- `ConditionIcon` carries a Ukrainian `aria-label` automatically.
- `Clock` has `role="timer"` and `aria-live="off"` built in.

---

## Step 8 — Motion & animation

- All decorative animation **must be gated** behind `prefers-reduced-motion`.
- All `--dur-*` tokens collapse to `0ms` automatically via `globals.css` — do not duplicate the media query unless creating a custom property.
- `pointer-events: none` required on all animated background layers (`FR-ANIM-04`).

---

## Step 9 — Content / copy rules

| Rule | Requirement |
|------|-------------|
| Language | Ukrainian-first; English only for tiny system labels |
| Tone | No exclamation marks anywhere (`BC-BRAND-01`) |
| Comfort rationale | ≤ 80 chars, single Ukrainian sentence, no emoji (`FR-COMFORT-03`) |
| Emoji | **Only** a country flag in city search result rows (`FR-SEARCH-02`) — nowhere else |
| Footer jokes | Deterministic by day-of-year, dry and calm (`FR-JOKES-01`) |

---

## Step 10 — Pre-commit checklist

Run through this before marking any UI task done:

- [ ] Import only from `@/components/ds` — never Lucide or shadcn directly
- [ ] Semantic CSS vars only (`--brand`, `--text`…), zero raw hex values
- [ ] All numbers: `--font-mono` + `tnum`
- [ ] Every interactive element has a visible `:focus-visible` ring
- [ ] All decorative motion gated behind `prefers-reduced-motion`
- [ ] Ukrainian copy first; no exclamation marks
- [ ] `pointer-events: none` on animated background layers
- [ ] Theming via `data-theme="dark"` — not `prefers-color-scheme`
- [ ] TypeScript strict — no `any`, no implicit returns

---

## Reference files

| What | Where |
|------|-------|
| All CSS tokens | `app/globals.css` |
| DS component source | `components/ds/` |
| Design spec (full) | `DESIGN.md` |
| PRD / requirements | `docs/requirenments.md` |
| Capability specs | `docs/specs/` |
| DS reference JSX | `docs/design-system-extracted/components/` |
| DS token CSS | `docs/design-system-extracted/tokens/` |
| UI kit prototype | `docs/design-system-extracted/ui_kits/weather-explorer/index.html` |
| Logo SVGs | `public/logo-mark.svg` · `public/logo-wordmark.svg` |

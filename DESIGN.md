# DESIGN.md — Надворі · Weather Explorer

> **Single source of truth** for visual identity.  
> Referenced by `BC-BRAND-01`. Updated: 2026-06-25.  
> Source material: `docs/Weather Explorer Design System.zip` (extracted to `docs/design-system-extracted/`).

---

## Brand name

**Надворі** (Nadvori) — Ukrainian for *"outside / outdoors"*.  
English subtitle lockup: **WEATHER EXPLORER**.  
Tone: calm, practical, Ukrainian-first. No exclamation marks anywhere (`BC-BRAND-01`).

---

## Design system location

| Artefact | Path |
|----------|------|
| Extracted source | `docs/design-system-extracted/` |
| All token CSS | `docs/design-system-extracted/tokens/*.css` |
| Component JSX reference | `docs/design-system-extracted/components/` |
| Full UI-kit HTML prototype | `docs/design-system-extracted/ui_kits/weather-explorer/index.html` |
| Logo SVG assets | `public/logo-mark.svg` · `public/logo-wordmark.svg` |
| **Production TS components** | `components/ds/` |
| **Global CSS (all tokens)** | `app/globals.css` |

---

## Palette

### Brand ramp — Sky blue

| Token | Value | Role |
|-------|-------|------|
| `--sky-500` | `#2f6fb3` | Primary (light theme `--brand`) |
| `--sky-400` | `#5491cb` | Primary (dark theme `--brand`) |
| `--sky-600` | `#255a96` | Hover |
| `--sky-700` | `#1e4877` | Active |
| `--sky-50`  | `#eef5fb` | Soft tint backgrounds |

### Accent — Warm amber (sun)

| Token | Value | Role |
|-------|-------|------|
| `--amber-400` | `#e09a2f` | Accent (light) |
| `--amber-300` | `#e9b457` | Accent (dark) |

### Neutrals — Slate

Cool-gray ramp: `--slate-25` (#f8fafc) → `--slate-950` (#0d141a).  
Always consume via semantic aliases (`--text`, `--surface`, `--border`…), **never raw ramps**.

### Comfort semantics — muted, honest

| Tone | bg token | fg token | solid token | Score range |
|------|----------|----------|-------------|-------------|
| good | `--comfort-good-bg` | `--comfort-good-fg` | `#3f9d6b` | ≥ 70 |
| fair | `--comfort-fair-bg` | `--comfort-fair-fg` | `#cf9230` | 40–69 |
| poor | `--comfort-poor-bg` | `--comfort-poor-fg` | `#c75d4f` | < 40 |

Colours are muted — honest, not alarmist. All pass WCAG AA in both themes (`NFR-A11Y-02`).

---

## Semantic aliases

Always use these in component code — never hard-code hex values or raw ramp tokens.

```
--brand          --brand-hover    --brand-soft     --brand-border
--accent         --accent-soft
--bg             --surface        --surface-sunken --surface-hover
--text           --text-secondary --text-muted     --text-faint
--border         --border-strong  --border-subtle
--ring           --focus-ring
```

---

## Typography

### Fonts

| Font | Use | Source |
|------|-----|--------|
| **Onest** | All UI text, display, Cyrillic body | Google Fonts — loaded via `next/font/google` |
| **JetBrains Mono** | All numerics: temps, clock, lat/lon, precip/wind | Google Fonts — loaded via `next/font/google` |

CSS vars: `--font-sans` (Onest) · `--font-mono` (JetBrains Mono).

### Scale

| Token | Size | Use |
|-------|------|-----|
| `--text-2xs` | 11px | Micro labels (UPPERCASE + wide tracking) |
| `--text-xs`  | 12px | Metadata, secondary labels |
| `--text-sm`  | 14px | Body small, button labels |
| `--text-base`| 16px | Body default |
| `--text-md`  | 18px | Subheadings |
| `--text-lg`  | 22px | Section headings |
| `--text-xl`  | 28px | Hi temperature in day cards |
| `--text-2xl` | 36px | Location name |
| `--text-3xl` | 48px | ComfortBadge md |
| `--text-4xl` | 64px | Hero comfort number |

### Rules

- **Sentence case** everywhere readable. UPPERCASE only for micro labels with `--tracking-label` (0.08em).
- **Numerics** always in `--font-mono` with `font-variant-numeric: tabular-nums`.
- Degrees tight to number: `24°`. Units terse: `12%`, `9 км/год`.

---

## Spacing

4 px base grid. Generous, airy.

```
--space-1: 4px   --space-2: 8px   --space-3: 12px  --space-4: 16px
--space-5: 24px  --space-6: 32px  --space-7: 40px  --space-8: 48px
--space-9: 64px  --space-10: 80px
```

Controls: `--control-h-sm` 32px · `--control-h` 40px · `--control-h-lg` 48px.  
Content max-width: `--content-max` 1240px. Gutter: `--gutter` (24px).

---

## Corners — soft, not bubbly

| Token | Value | Used on |
|-------|-------|---------|
| `--radius-xs` | 4px | — |
| `--radius-sm` | 8px | Focus ring rounding |
| `--radius-md` | 12px | Inputs, buttons |
| `--radius-lg` | 16px | Cards |
| `--radius-xl` | 22px | Large panels, hero |
| `--radius-pill` | 999px | Chips, comfort badges, toggles |

---

## Shadows — cool-tinted, low contrast

```
--shadow-xs  0 1px 2px …/6%
--shadow-sm  0 1px 2px + 0 2px 6px
--shadow-md  0 2px 4px + 0 6px 16px     ← card hover
--shadow-lg  0 4px 8px + 0 16px 32px
--shadow-xl  hero comfort circle
```

Elevation rises with interactivity — never decorative. Dark theme deepens opacity.

---

## Motion

Calm, unhurried. Nothing bounces.

| Token | Value | Use |
|-------|-------|-----|
| `--dur-fast` | 140ms | Hover/press feedback |
| `--dur-base` | 220ms | Card lifts, entrances |
| `--dur-slow` | 360ms | Page-level transitions |
| `--dur-ambient` | 1200ms | Background sky drift |
| `--ease-out` | `cubic-bezier(0.22,0.61,0.36,1)` | All entrances |

Press states: buttons → `scale(0.99)`, icon buttons → `scale(0.94)`.  
Cards hover → `translateY(-2px)`.  
**All durations collapse to 0ms under `prefers-reduced-motion`** (`FR-ANIM-03`).

---

## Focus

3px soft sky ring (`--focus-ring: 0 0 0 3px var(--ring)`).  
**Never removed** (`NFR-A11Y-01`). Applied via `:focus-visible` in `globals.css`.

---

## Themes

Light (default) and dark via `[data-theme="dark"]` on `<html>`.  
Toggle lives in the header (`IconButton` + `Switch`).  
Dark lifts brand to `--sky-400`, deepens surfaces to slate-900/950.

---

## Backgrounds (animated sky)

Condition-aware gradient driven by the active city's **sunrise/sunset**, not the viewer's clock (`FR-ANIM-02`).

| Condition | Gradient tokens |
|-----------|-----------------|
| Day | `--sky-day-top` → `--sky-day-bottom` |
| Dusk | `--sky-dusk-top` → `--sky-dusk-bottom` |
| Night | `--sky-night-top` → `--sky-night-bottom` |

Particles: rain, snow, cloud drift. All behind `pointer-events: none` (`FR-ANIM-04`).  
Static gradient fallback under `prefers-reduced-motion`.

Header and footer use `backdrop-filter: blur(12px)` over a translucent surface — sky shows through softly.

---

## Iconography

**System: Lucide** via `lucide-react` npm package (`^1.21.0`).  
Stroke: **1.75** (lighter than Lucide's 2 default). Rounded caps/joins. 24px grid.  
The `Icon` component (`components/ds/core/Icon.tsx`) enforces consistent stroke.

### Condition → icon mapping (via `ConditionIcon`)

| Condition | Day icon | Night icon |
|-----------|----------|------------|
| `clear`   | `Sun` (amber tint) | `Moon` (sky-blue tint) |
| `partly`  | `CloudSun` | `CloudMoon` |
| `cloudy`  | `Cloud` | `Cloud` |
| `fog`     | `CloudFog` | `CloudFog` |
| `drizzle` | `CloudDrizzle` | `CloudDrizzle` |
| `rain`    | `CloudRain` | `CloudRain` |
| `snow`    | `CloudSnow` | `CloudSnow` |
| `storm`   | `CloudLightning` | `CloudLightning` |

### UI icons used

`Search` · `MapPin` · `LocateFixed` · `Sunrise` · `Sunset` · `Wind` · `Droplets` · `Gauge` · `Clock` · `Plus` · `Minus` · `X` · `ChevronRight` · `MessageCircle`

**Emoji rule:** the **only** sanctioned emoji is a country flag in a city search result (`FR-SEARCH-02`). Nowhere else — not in headings, rationale sentences, jokes, or buttons.

---

## Components

All live in `components/ds/`. Import from the barrel:

```ts
import { Button, Card, Badge, Chip, Icon, IconButton, Input, Switch, Tabs } from "@/components/ds";
import { ComfortBadge, DayCard, ConditionIcon, Clock, CityResult } from "@/components/ds";
```

### Core

| Component | File | Description |
|-----------|------|-------------|
| `Icon` | `core/Icon.tsx` | Lucide wrapper at 1.75 stroke, `currentColor` |
| `Button` | `core/Button.tsx` | `primary` · `secondary` · `outline` · `ghost` |
| `Card` | `core/Card.tsx` | Base surface, optional interactive lift + selected ring |
| `Badge` | `core/Badge.tsx` | Status pill: `neutral` · `brand` · `accent` · `good` · `fair` · `poor` |
| `Chip` | `core/Chip.tsx` | Removable token for pinned cities |
| `IconButton` | `core/IconButton.tsx` | Square icon control, always requires `label` |
| `Input` | `core/Input.tsx` | Sunken field with optional icon and `loading` spinner |
| `Switch` | `core/Switch.tsx` | Pill toggle for theme / compare view |
| `Tabs` | `core/Tabs.tsx` | Segmented control (Forecast / Map / Compare) |

### Weather domain

| Component | File | Description |
|-----------|------|-------------|
| `ConditionIcon` | `weather/ConditionIcon.tsx` | Condition → Lucide glyph, Ukrainian aria-label |
| `ComfortBadge` | `weather/ComfortBadge.tsx` | 0–100 circle, tone-coloured. `comfortTone()` exported |
| `DayCard` | `weather/DayCard.tsx` | 7-day grid card: weekday, icon, hi/lo, precip, wind, comfort |
| `Clock` | `weather/Clock.tsx` | Live `role="timer"` clock in tabular mono (`FR-CLOCK-01`) |
| `CityResult` | `weather/CityResult.tsx` | Search suggestion row with flag emoji support |

---

## Content / voice

- **Ukrainian-first.** English only for tiny system labels.
- **No exclamation marks** (`BC-BRAND-01`).
- **One number, then the detail.** Lead with comfort score, follow with evidence.
- ComfortBadge rationale: ≤ 80 chars, single Ukrainian sentence, no emoji (`FR-COMFORT-03`).
- Footer jokes: deterministic by day-of-year, dry and calm (`FR-JOKES-01`).
- Casing: sentence case everywhere. UPPERCASE only on micro labels with wide tracking.
- Numerics: always tabular mono. `24°` · `12%` · `9 км/год`.

---

## Checklist for new UI work

- [ ] Import only from `components/ds` — never from Lucide or shadcn directly
- [ ] Use semantic CSS vars (`--brand`, `--text`, …), never raw hex
- [ ] Numbers in `--font-mono` with `tnum` class or `font-variant-numeric: tabular-nums`
- [ ] Pair every interactive element with a visible `:focus-visible` ring
- [ ] Gate all decorative motion behind `prefers-reduced-motion` check
- [ ] Ukrainian copy first; no exclamation marks
- [ ] `pointer-events: none` on animated background layers
- [ ] `data-theme="dark"` on `<html>` — never `prefers-color-scheme` media query for theming

# Capability Specs — Implementation Order

Each spec lives in `docs/specs/NN-<capability>.md` and follows the same shape:
YAML front-matter → Overview → Acceptance Criteria → Contracts → File Plan → Tests → Out of Scope.

## Dependency graph

```
01-shell ──────────────────────────────────────────┐
    │                                               │
    ├─► 02-top-clock                                │
    │                                               │
    ├─► 03-city-search ──────────────────────────── │ ──► 07-map
    │                                               │
    ├─► 04-bottom-jokes                             │
    │                                               │
    └─► 05-forecast ─────────────────────────────── ┤
              │                                     │
              └─► 06-comfort-score                  │
              │                                     │
              └─► 08-animated-bg ◄──────────────────┘
                                                    
    (03 + 05 + 06) ──────────────────────────────► 09-weekend-compare
```

## Ordered table

| # | File | Capability | Requires | Key FRs |
|---|------|------------|----------|---------|
| 1 | `01-shell.md` | Shell & Navigation | — | FR-SHELL-01/02/03 |
| 2 | `02-top-clock.md` | Top Clock | shell | FR-CLOCK-01 |
| 3 | `03-city-search.md` | City Search | shell | FR-SEARCH-01…05 |
| 4 | `04-bottom-jokes.md` | Footer Jokes | shell | FR-JOKES-01 |
| 5 | `05-forecast.md` | 7-Day Forecast | shell, city-search | FR-FORECAST-01…05 |
| 6 | `06-comfort-score.md` | Comfort Score | forecast | FR-COMFORT-01…05 |
| 7 | `07-map.md` | Interactive Map | shell, city-search | FR-MAP-01…05 |
| 8 | `08-animated-bg.md` | Animated Background | shell, forecast | FR-ANIM-01…04 |
| 9 | `09-weekend-compare.md` | Weekend Compare | shell, city-search, forecast, comfort-score | FR-COMPARE-01…03 |

## Rationale for order

1. **Shell first** — every other capability renders inside the shell layout.
2. **Top clock** — trivially slots into the shell's top bar immediately after.
3. **City search** — establishes the `?lat&lon&name` URL contract that all data capabilities depend on.
4. **Footer jokes** — pure/static, zero dependencies beyond the shell; safe to do early while others ramp up.
5. **Forecast** — the data backbone; depends on city search to know what to fetch.
6. **Comfort score** — pure function on top of forecast data; no new fetching.
7. **Map** — client-only, depends on city search for location and reverse-geocode route.
8. **Animated background** — depends on forecast for condition + sunrise/sunset.
9. **Weekend compare** — integrates all prior capabilities; deliberately last.

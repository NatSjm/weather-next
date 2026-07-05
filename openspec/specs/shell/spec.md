# Shell Capability Spec

## Purpose

Defines the persistent application shell: top navigation bar, responsive layout contract, empty-state hero, theme persistence, and centralized i18n strings with accessible focus indicators.

---

## Requirements

### Requirement: Shell frame and top navigation
The system SHALL render a persistent application shell with a top bar and a main content area. The top bar MUST include a brand area, a theme toggle control, and a dedicated clock slot for a downstream capability.

#### Scenario: Top bar is always visible
- **WHEN** a visitor opens the application route
- **THEN** the shell renders with a visible top bar and main content container

#### Scenario: Clock slot is reserved
- **WHEN** the shell renders before the top-clock capability is implemented
- **THEN** the top bar still includes a deterministic clock slot placeholder area

---

### Requirement: Responsive column layout contract
The system SHALL adapt the main shell layout by breakpoint: single-column below 768 px, two-column from 768 px to 1279 px, and three-column at 1280 px and above. Column sizing MUST be controlled by CSS custom properties so downstream capabilities can reuse the same layout contract.

#### Scenario: Mobile layout
- **WHEN** viewport width is below 768 px
- **THEN** the main content is rendered in a single-column arrangement

#### Scenario: Tablet layout
- **WHEN** viewport width is from 768 px through 1279 px
- **THEN** the main content is rendered in a two-column arrangement

#### Scenario: Desktop layout
- **WHEN** viewport width is 1280 px or greater
- **THEN** the main content is rendered in a three-column arrangement

---

### Requirement: Empty-state hero on no active location
The system SHALL render an empty-state hero when there is no active location in URL query parameters. In this state, hero heading and subheading MUST be centered and the city-search entry point MUST be visually prominent, while forecast/map/background panels remain hidden.

#### Scenario: No query location
- **WHEN** the URL does not include an active location parameter set
- **THEN** the shell displays the centered empty-state hero and hides dependent weather panels

#### Scenario: Location present in URL
- **WHEN** the URL includes active location query parameters
- **THEN** the shell does not render the empty-state hero and allows dependent content regions to render

---

### Requirement: Theme persistence without cookies
The system SHALL persist user theme selection in local storage key `theme` and mirror the active value on the document root as `data-theme`. The system MUST NOT use cookies for theme state.

#### Scenario: User toggles theme
- **WHEN** a user activates the theme toggle
- **THEN** the selected theme is written to local storage and reflected on the root `data-theme` attribute

#### Scenario: Subsequent visit
- **WHEN** the page is reopened in the same browser context
- **THEN** the shell restores the previously selected theme from local storage

---

### Requirement: Centralized shell strings and focus visibility
The system SHALL source shell-visible copy from centralized Ukrainian-first i18n dictionaries with English fallback and SHALL provide visible focus indicators for all interactive shell controls.

#### Scenario: Shell copy source
- **WHEN** shell UI strings are rendered
- **THEN** they are read from i18n modules rather than hardcoded in component bodies

#### Scenario: Keyboard focus in shell controls
- **WHEN** a user tabs through shell interactive controls
- **THEN** each control shows a visible focus style that meets accessibility baseline expectations

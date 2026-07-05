<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->


---

<!-- BEGIN:project-docs-rules -->
# Project documentation — mandatory reading

Before writing **any** code, read the following documents in order:

1. **`docs/requirenments.md`** — the single source of truth for all requirements (FR-*, NFR-*, TC-*, BC-*). Every ID referenced in specs and code traces back here.
2. **`docs/product-brief.md`** — business narrative, user journeys, MVP boundary. Clarifies *why* each requirement exists.
3. **`docs/specs/00-index.md`** — capability list, dependency graph, implementation order. Always implement capabilities in the order defined there.
4. **`docs/specs/NN-<capability>.md`** — the spec for the capability you are about to implement. Read the full file before touching any code.

## Rules

- Never implement a capability before all its `requires:` capabilities are shipped.
- All requirement IDs (e.g. `FR-SEARCH-01`) referenced in spec files must remain traceable to `docs/requirenments.md`.
- If a requirement changes, update `docs/requirenments.md` first, then the affected spec file(s), then the code.
- If you discover a gap between a spec and the PRD, note it in the spec file under a `## Open questions` section before proceeding.
<!-- END:project-docs-rules -->


---

<!-- BEGIN:current-state-rules -->
# Current state log — mandatory update

`docs/current-state.md` is the agent's working memory across sessions.

## Rules

- **Read** `docs/current-state.md` at the start of every session to understand what has already been done and what comes next.
- **Write** to `docs/current-state.md` at the **end of every session**, even if only a small change was made.
- Prepend a new `## Last action` block at the top of the log (keep all previous entries below).
- The entry must include:
  - `Timestamp` — ISO 8601 UTC (`2026-07-04T14:32:00Z`)
  - `Agent/author` — your name, model identifier, or "human"
  - `Session goal` — one line describing the intent
  - `What was done` — bullet list of concrete file paths created / edited / deleted
  - `Current implementation status` — updated capability table (copy from previous entry and tick boxes)
  - `What comes next` — 1-2 sentences
- Never delete or rewrite old log entries — this is an append-only audit trail.
- If the session ends abnormally (build error, test failure), record the failure state and the last known good state in the log.
<!-- END:current-state-rules -->


---

<!-- BEGIN:openspec-rules -->
# OpenSpec workflow — change management

This project uses **openspec** to manage planned changes. All feature work flows through `openspec/changes/`.

## Directories

- `openspec/changes/<name>/` — active change: `proposal.md`, `design.md`, `specs/`, `tasks.md`
- `openspec/changes/archive/YYYY-MM-DD-<name>/` — completed changes (read-only history)
- `openspec/specs/<capability>/spec.md` — canonical machine-readable specs, synced from delta specs on archive

## Rules

- Before starting implementation, run `openspec status --change "<name>" --json` to verify artifact completion and understand scope.
- Never edit files inside `openspec/changes/archive/` — archives are immutable.
- Delta specs live at `openspec/changes/<name>/specs/<capability>/spec.md`. They are synced to `openspec/specs/<capability>/spec.md` when a change is archived.
- `openspec/specs/` is the source of truth for machine-readable capability specs after a change is archived. `docs/specs/` remains the human-readable source.
- Use the `/opsx:archive` prompt (`.github/prompts/opsx-archive.prompt.md`) to archive a completed change — do not move change directories manually.
- Use the `/opsx:propose` and `/opsx:apply` prompts to create and implement new changes.
<!-- END:openspec-rules -->

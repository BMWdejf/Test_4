# 7. Structured Development Process with Design Lock, Dependency Auditing & Quality Gates

Date: 2026-05-26

## Status

Accepted

## Context

Recurring categories of failures have surfaced during development that share a common root cause: the absence of a defined, preventive process applied consistently before and during every task.

Specific failure patterns observed:

- **Runtime compatibility errors** caused by third-party packages that ship CommonJS being consumed by an ESM-only bundler (Next.js + Turbopack). These errors only appear at runtime, not at install time, and require multiple debugging iterations to diagnose.
- **Broken user flows** caused by incomplete upfront mapping of redirect chains and server-side branching logic. Code paths that only activate under specific server-side conditions are not visible from the client perspective alone.
- **Visual drift** — UI components implemented without consulting the approved Figma design, causing inconsistencies that require rework.
- **Reactive quality checks** — linting, type-checking, and build verification were run only after bugs appeared rather than being enforced continuously as a gate on every change.

Without a defined process, every new task restarts from zero and repeats the same failure patterns. Each of these failures could have been prevented by a short, structured step that was skipped.

The Loci monorepo uses Next.js (App Router) with Turbopack, NestJS, pnpm workspaces, and Turborepo. It has both human contributors and AI agent contributors (Claude Code). Any process must be legible and enforceable for both.

## Decision

We will adopt a **six-phase structured development process** that applies to every task resulting in a code change — bug fix, feature, refactor, or dependency update.

The process is documented in full at [`docs/process/development-process.md`](../../process/development-process.md) and consists of:

- **Phase 0 — Task Preparation**: Scope the task fully before writing any code.
- **Phase 1 — Dependency & Compatibility Audit**: Verify module format (CJS vs ESM) and API signatures of any new package before installation.
- **Phase 2 — Flow & Architecture Mapping**: Produce a complete navigation/redirect diagram for any task involving routing, auth, or server/client boundaries.
- **Phase 3 — Implementation Order**: Follow a dependency-first sequence (infra → utilities → UI), consulting Figma before every UI component.
- **Phase 4 — Quality Gates**: Three mandatory gates before any commit — static analysis (Biome), unit tests (Jest), production build (Next.js / NestJS).
- **Phase 5 — Additive-Only Policy**: New features are added as new modules; existing verified components are not rewritten without an explicit approved change in Figma.

Additionally, a **Design Lock Policy** designates Figma as the single source of truth for all visual decisions, and a **Security Policy** enumerates non-negotiable rules for secrets, auth, and environment variable handling.

A **Debug Journal** entry is required for every bug fix, documenting root cause, verification method, fix, and process improvement.

Supporting artefacts:

| Artefact | Location |
|---|---|
| Process document | `docs/process/development-process.md` |
| Design tokens reference | `docs/process/design-tokens.md` |
| Task checklist (Phase 0) | `docs/process/templates/task-checklist.md` |
| Dependency audit form (Phase 1) | `docs/process/templates/dependency-audit.md` |
| Flow diagram template (Phase 2) | `docs/process/templates/flow-diagram.md` |
| Figma consultation record | `docs/process/templates/figma-consultation.md` |
| Debug Journal entry template | `docs/process/templates/debug-journal-entry.md` |
| Security checklist | `docs/process/templates/security-checklist.md` |
| Pre-commit hook | `scripts/git-hooks/pre-commit` |
| Hook installer | `scripts/install-hooks.sh` |
| AI agent instructions | `CLAUDE.md` |

## Consequences

**Positive:**
- Recurring failure patterns (ESM/CJS incompatibility, broken redirect chains, visual drift) are caught before implementation begins rather than after a runtime error appears.
- Quality gates are enforced at the commit level, making CI a secondary safety net rather than the primary detector.
- Both human contributors and AI agents have a shared, explicit checklist to follow, reducing per-task judgment variance.
- The Debug Journal creates institutional knowledge that survives context resets and contributor turnover.

**Trade-offs:**
- Each task now has mandatory pre-implementation steps. Small changes (e.g., a one-line type fix) still nominally pass through Phase 0, though most phases will be trivially short for low-risk changes.
- The Design Lock Policy means visual adjustments require an explicit Figma update first — direct in-code style tweaks are no longer permitted.
- Pre-commit hooks add a few seconds to every local commit. Developers must run `scripts/install-hooks.sh` once after cloning.
- The process requires Figma access to consult designs. Contributors without Figma access must request design exports or screenshots before implementing UI.

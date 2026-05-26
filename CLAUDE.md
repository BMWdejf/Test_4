# Loci — Claude Code Instructions

This file defines how Claude Code must behave in this repository. Every task, no matter how small, follows the structured development process defined in [`docs/process/development-process.md`](docs/process/development-process.md).

---

## Project Overview

**Loci** is a monorepo managed with pnpm workspaces + Turborepo, running inside Docker containers.

| App / Package | Stack | Path |
|---|---|---|
| `www` | Next.js 15, App Router, Tailwind CSS v4, shadcn/ui | `apps/www/` |
| `api` | NestJS, Node.js 24 | `apps/api/` |
| `config` | Shared Biome + Jest + TS config | `packages/config/` |

**All CLI commands** must be run via `bin/loci` (routes into the Docker workspace container):
```bash
bin/loci pnpm turbo check     # Gate 1 — static analysis
bin/loci pnpm turbo test      # Gate 2 — unit tests
bin/loci pnpm turbo build     # Gate 3 — production build
bin/loci pnpm add <pkg>       # install a package
```

---

## Mandatory Process — Every Task

Before writing any code, work through the relevant phases:

### Phase 0 — Task Preparation (always)
1. Identify what must be created or changed.
2. List files to create, modify, and not touch.
3. **UI involved?** → Consult Figma before writing any code (see Design Lock below).
4. **Routing / auth / server-client boundary involved?** → Produce a flow diagram first.
5. **New packages required?** → Complete a dependency audit before installation.

### Phase 1 — Dependency Audit (new/updated packages only)
- Inspect `node_modules/<pkg>/` for CJS (`require()`) vs ESM (`import/export`).
- If CJS: add to `transpilePackages` in `apps/www/next.config.ts` **before** writing any import.
- Verify API signatures from `.d.ts` files, not README.

### Phase 2 — Flow Mapping (routing / auth / boundaries)
- Map every redirect/navigation path including error and edge cases.
- Define server action return cases and client behaviour for each.
- Identify server/client boundary per module.

### Phase 3 — Implementation Order
1. Server infrastructure (route handlers, middleware, layout guards)
2. Shared utilities and types
3. UI components — primitive to composite; **Figma consulted for each**
4. Tests — written alongside, not deferred

### Phase 4 — Quality Gates (always, before every commit)
```bash
bin/loci pnpm turbo check   # must pass with zero errors
bin/loci pnpm turbo test    # all tests must pass
bin/loci pnpm turbo build   # build must succeed
```
All three are mandatory. None may be skipped. If any fails, fix the issue before committing.

After any config change (env vars, bundler config), restart the dev server before re-running gates.

### Phase 5 — Additive-Only (extending existing features)
- Add new components/routes/modules — do not rewrite existing verified ones.
- Do not change the visual design of existing components without an explicit Figma update.
- Design tokens may only be extended, never replaced.

---

## Design Lock Policy

**Figma is the single source of truth for all visual decisions.**

- **File:** `https://www.figma.com/design/70zjRaBnFJZmzu0xlaG1M3/`
- Before implementing any UI element, consult the Figma node via the Figma MCP tool (`mcp__d8513fb8...`).
- Extract exact values: dimensions, colors (as CSS variables from [design-tokens.md](docs/process/design-tokens.md)), typography, spacing, assets.
- Record every consultation using [templates/figma-consultation.md](docs/process/templates/figma-consultation.md).
- Any discrepancy between implementation and Figma is a **bug**, not a style preference.

**Active design tokens** → [`docs/process/design-tokens.md`](docs/process/design-tokens.md)

Key screen node IDs:
- Home Page: `429:939`
- Login: `480:4863`
- Create Account: `482:9957`
- Collection Page: `477:2329`
- Product Detail: `475:3086`

---

## Security — Non-Negotiable Rules

1. **Never commit secrets.** Verify `.gitignore` before every commit. No `.env*` files in staging.
2. **Server-only values** (auth secrets, DB URLs) never in `NEXT_PUBLIC_*` or client components.
3. **Auth checks server-side.** Client-side guards are supplementary only.
4. **No `process.env.VAR!`** — validate env vars at startup with descriptive errors.

---

## Debug Journal

Every bug fix requires a structured root cause analysis **before** writing the fix.

1. Observe the symptom precisely.
2. Localize to file + function.
3. Identify root cause (why it failed, not just what failed).
4. Verify the root cause.
5. Write the fix.
6. Document the process improvement.

Use [templates/debug-journal-entry.md](docs/process/templates/debug-journal-entry.md). Store entries in `docs/process/debug-journal/`.

---

## Architecture Decisions

Significant decisions are recorded as ADRs in `docs/architecture/decisions/`. When a new architectural choice is made, create an ADR before implementing.

---

## Tooling Reference

| Tool | Config | Command |
|---|---|---|
| Linter + formatter | `biome.json` | `bin/loci pnpm turbo check` |
| Unit tests | `jest.config.ts` | `bin/loci pnpm turbo test` |
| E2E tests | `playwright.config.ts` | `docker compose --profile e2e up --exit-code-from www-e2e www-e2e` |
| Production build | — | `bin/loci pnpm turbo build` |
| Install hooks | `scripts/install-hooks.sh` | `./scripts/install-hooks.sh` |

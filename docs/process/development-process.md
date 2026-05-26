# Development Process

This document defines the mandatory development process for all contributors to the Loci monorepo — human and AI agents alike. Every task that results in a code change must follow all applicable phases. The rationale for this process is documented in [ADR 0007](../architecture/decisions/0007-structured-development-process.md).

A **task** is any work that results in a code change: bug fix, new feature, refactor, or dependency update.

---

## Quick Reference

```
Phase 0  →  Scope the task fully (always required)
Phase 1  →  Dependency audit (required when adding/updating packages)
Phase 2  →  Flow & architecture mapping (required for routing, auth, or server/client changes)
Phase 3  →  Implement in dependency-first order (always required)
Phase 4  →  Quality gates — all three must pass before committing (always required)
Phase 5  →  Additive-only policy (required when extending existing features)
```

Use [templates/task-checklist.md](templates/task-checklist.md) as a per-task checklist.

---

## Phase 0 — Task Preparation

Before any code is written, the task must be fully scoped.

**Required steps:**

1. Identify exactly what must be created or changed.
2. List which files will be created, modified, or must not be touched.
3. If the task involves **any UI element** → a Figma consultation is mandatory before implementation. Record it using [templates/figma-consultation.md](templates/figma-consultation.md).
4. If the task involves **routing, authentication, or server/client boundaries** → produce a flow diagram before implementation. Use [templates/flow-diagram.md](templates/flow-diagram.md).
5. If the task requires **any new or updated third-party package** → complete a dependency audit before installation. Use [templates/dependency-audit.md](templates/dependency-audit.md).

**References:**
- [Turborepo workspace conventions](https://turbo.build/repo/docs/crafting-your-repository/structuring-a-repository)

---

## Phase 1 — Dependency & Compatibility Audit

Before adding or relying on any third-party package, its module format and API must be verified. Runtime compatibility errors caused by CJS packages in an ESM bundler context only appear at runtime — not at install time.

**Required steps:**

1. Determine whether the package distributes **CommonJS or ES Modules**.
   - Inspect the `dist/` or `lib/` directory of the installed package for `require()` calls.
   - Check the `"type"` field in the package's `package.json` (`"module"` = ESM, absent or `"commonjs"` = CJS).
2. If the package uses **CommonJS** internally: add it to `transpilePackages` in `next.config.ts` before writing any code that imports it.
3. Verify the **actual API signatures** by reading the package's distributed type definitions (`.d.ts` files), not just the README or documentation — docs may be outdated.
4. Check for unresolved **peer dependency warnings** after installation.

Record the audit using [templates/dependency-audit.md](templates/dependency-audit.md).

**References:**
- [Next.js `transpilePackages`](https://nextjs.org/docs/app/api-reference/config/next-config-js/transpilePackages)
- [Turbopack ESM support](https://nextjs.org/docs/app/api-reference/turbopack)
- [pnpm peer dependency handling](https://pnpm.io/npmrc#auto-install-peers)

---

## Phase 2 — Flow & Architecture Mapping

Before implementing features that involve routing, authentication, or data boundaries, the complete interaction model must be mapped.

**Required steps:**

1. Produce a **complete redirect/navigation diagram** covering every possible outcome: success, partial success, error, and edge cases (unauthenticated access, expired session, email unverified, etc.).
2. Identify all places where a **server action may or may not return a result**, and define the expected client behaviour for each case.
3. Define the **server/client boundary** for each module:
   - Which concerns belong in Server Components
   - Which in Client Components
   - Which are shared utilities
4. Verify that no **dead-end states** exist: no pages with no forward path, no infinite redirect loops, no unreachable states.

Record the mapping using [templates/flow-diagram.md](templates/flow-diagram.md).

**References:**
- [Next.js App Router — server and client components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Next.js dynamic routes](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes)
- [NestJS architecture overview](https://docs.nestjs.com/first-steps)

---

## Phase 3 — Implementation Order

Implementation follows a **dependency-first order** to reduce backtracking.

**Sequence:**

1. **Server-side infrastructure** — singletons, route handlers, layout guards, middleware
2. **Shared utilities and helpers** — functions, types, constants
3. **UI components** — ordered from most primitive (no dependencies) to most composite (many dependencies)
4. **Tests** — written alongside each component, not deferred

**For every UI component:**
- The Figma design must be consulted before writing any code (see [Design Lock Policy](#design-lock-policy) below).
- The implementation must match the approved Figma design exactly.
- Record the consultation using [templates/figma-consultation.md](templates/figma-consultation.md).
- No visual decisions are made by the implementer without an explicit Figma reference.

**References:**
- [Figma REST API — Nodes](https://www.figma.com/developers/api#nodes-endpoints)
- [Figma MCP integration](https://www.figma.com/developers/mcp)
- [shadcn/ui component installation](https://ui.shadcn.com/docs/cli)
- [Biome formatter and linter](https://biomejs.dev/guides/getting-started/)

---

## Phase 4 — Quality Gates

Every task must pass three gates in sequence before any code is committed. All three are **mandatory**; none may be skipped or deferred.

**Gate 1 — Static analysis and formatting**
```bash
bin/loci pnpm turbo check
```
The linter and formatter must report zero errors across all changed files. This includes:
- Style violations
- Type unsafety patterns (non-null assertions on environment variables, unchecked casts)
- Unused imports

**Gate 2 — Unit tests**
```bash
bin/loci pnpm turbo test
```
All existing tests must continue to pass. Any new logic introduced by the task must have corresponding test coverage. Async Server Components must be properly mocked.

**Gate 3 — Production build**
```bash
bin/loci pnpm turbo build
```
A full production build must complete without errors. All routes must compile cleanly. This gate catches issues that static analysis misses:
- Runtime incompatibilities (ESM/CJS)
- Missing environment variable guards
- Bundler configuration errors

> After any configuration change (bundler config, environment variables), restart the development server before re-running the gates.

The pre-commit hook (`scripts/git-hooks/pre-commit`) runs all three gates automatically on every commit. Install it once with:
```bash
./scripts/install-hooks.sh
```

**References:**
- [Biome — running checks](https://biomejs.dev/guides/integrate-in-editor/)
- [Jest configuration for Next.js](https://nextjs.org/docs/app/guides/testing/jest)
- [Next.js build output](https://nextjs.org/docs/app/api-reference/cli/build)

---

## Phase 5 — Adding New Features (Additive-Only Policy)

When extending existing functionality:

- New features are added as **new components, routes, or modules** — existing verified ones are not rewritten.
- The visual design of existing components must **not be changed** unless an explicit design change has been approved in Figma first.
- **Design tokens** (color palette, typography scale, spacing scale, border radius, shadows) are frozen once established — they may only be extended, never replaced.
- Any new UI element must be sourced from Figma before implementation; no visual decisions are made by inference.

---

## Design Lock Policy

Figma is the **single source of truth** for all visual decisions.

- **Figma file:** `https://www.figma.com/design/70zjRaBnFJZmzu0xlaG1M3/`
- Before implementing any UI element (component, layout, page), the Figma node must be consulted via the Figma MCP or API to retrieve exact dimensions, color values, typography, spacing, and assets.
- A [`design-tokens.md`](design-tokens.md) reference document maps all active design values to their Figma node origins.
- Visual design is **locked** after approval — it cannot be changed during development, only supplemented with explicitly requested additions.
- Any discrepancy between implemented UI and Figma is treated as a **bug**, not a style preference.

Record every Figma consultation using [templates/figma-consultation.md](templates/figma-consultation.md).

**References:**
- [Figma REST API — Getting file nodes](https://www.figma.com/developers/api#get-file-nodes-endpoint)
- [Figma Variables & design tokens](https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma)

---

## Security Policy

The following rules are **non-negotiable** and must be verified at every stage.

1. **Secrets and private keys must never appear in version control.** Verify `.gitignore` covers all `.env*` files before every commit.
2. **Server-only values** (auth secrets, session keys, database URLs) must never be accessible in client-side code. Guard them with `server-only` module boundaries.
3. **Access control checks** (authentication status, role verification, email verification) must always be enforced **server-side**. Client-side guards are supplementary only.
4. **Environment variables must be validated at startup** with descriptive error messages — not via `process.env.VAR!` non-null assertions.

Use [templates/security-checklist.md](templates/security-checklist.md) as a pre-commit verification step.

**References:**
- [Next.js environment variables security](https://nextjs.org/docs/app/api-reference/config/environment-variables)
- [OWASP — Sensitive data exposure](https://owasp.org/www-project-top-ten/2017/A3_2017-Sensitive_Data_Exposure)

---

## Debug Journal

Every bug fix must be preceded by a structured root cause analysis. This prevents recurring bugs and builds institutional knowledge.

Create a new entry for each bug fix using [templates/debug-journal-entry.md](templates/debug-journal-entry.md). Each entry must include:

1. **Observed symptom** — what the user or system experienced
2. **File and function** — where the issue was localized
3. **Root cause** — not just what failed, but why
4. **Verification** — how the root cause was confirmed
5. **Fix** — what was changed
6. **Process improvement** — what addition to this process prevents recurrence

Store entries in `docs/process/debug-journal/` named `YYYY-MM-DD-short-description.md`.

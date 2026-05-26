# Task Checklist

Copy this file for each new task. Fill in all applicable sections before writing code.

**Task:** <!-- one-line description -->
**Date:** <!-- YYYY-MM-DD -->
**Branch:** <!-- branch name -->

---

## Phase 0 — Task Preparation

- [ ] Identified exactly what must be created or changed
- [ ] Listed files to be created: <!-- list or N/A -->
- [ ] Listed files to be modified: <!-- list or N/A -->
- [ ] Listed files that must not be touched: <!-- list or N/A -->

**UI involvement?**
- [ ] No UI changes involved → skip Figma consultation
- [ ] UI changes involved → Figma consulted, record filed at: <!-- path to figma-consultation.md entry -->

**Routing / Auth / Server-client boundary involvement?**
- [ ] No routing/auth changes → skip flow diagram
- [ ] Routing/auth changes involved → flow diagram produced at: <!-- path to flow-diagram.md entry -->

**New or updated packages required?**
- [ ] No new packages → skip dependency audit
- [ ] New packages required → dependency audit completed at: <!-- path to dependency-audit.md entry -->

---

## Phase 1 — Dependency Audit (if applicable)

- [ ] Module format verified (CJS or ESM)
- [ ] If CJS: added to `transpilePackages` in `next.config.ts`
- [ ] API signatures verified from `.d.ts` files, not just documentation
- [ ] No unresolved peer dependency warnings

---

## Phase 2 — Flow Mapping (if applicable)

- [ ] All redirect/navigation paths mapped (success, error, edge cases)
- [ ] Server action return cases defined
- [ ] Server/client boundary defined for each module
- [ ] No dead-end states or infinite redirect loops

---

## Phase 3 — Implementation

- [ ] Server-side infrastructure implemented first
- [ ] Shared utilities implemented second
- [ ] UI components implemented last, each with a Figma consultation
- [ ] Tests written alongside implementation (not deferred)

---

## Phase 4 — Quality Gates

- [ ] **Gate 1 — Static analysis:** `bin/loci pnpm turbo check` passes with zero errors
- [ ] **Gate 2 — Unit tests:** `bin/loci pnpm turbo test` passes
- [ ] **Gate 3 — Production build:** `bin/loci pnpm turbo build` completes without errors

---

## Security Verification

- [ ] No secrets committed (`.gitignore` verified)
- [ ] Server-only values not accessible client-side
- [ ] Access control enforced server-side
- [ ] Environment variables validated at startup (no `!` non-null assertions)

---

## Notes

<!-- Any observations, decisions made, or items for follow-up -->

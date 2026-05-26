# Debug Journal Entry

**ID:** <!-- YYYY-MM-DD-short-description, e.g. 2026-05-26-auth-redirect-loop -->
**Date:** <!-- YYYY-MM-DD -->
**Reporter:** <!-- name or "claude-code" -->
**Task / PR:** <!-- related branch, PR, or issue -->

---

## 1. Observed Symptom

<!-- What the user or system experienced. Be concrete — include error messages, HTTP status codes, UI behaviour. -->

```
<!-- error output, stack trace, or screenshot description -->
```

---

## 2. Localization

**File:** `<!-- e.g. apps/www/src/app/auth/actions.ts -->`
**Function / route:** `<!-- e.g. signIn() -->`
**Line:** `<!-- e.g. 47 -->`

<!-- How was the issue localized? (e.g. "added console.log at auth callback, confirmed redirect target was null") -->

---

## 3. Root Cause

<!-- Not just what failed, but WHY. What assumption was wrong? What contract was violated? -->

<!-- Example: "The `signIn()` server action returned `undefined` on the first render because the session cookie had not yet been written when the redirect executed. The code assumed the session was synchronously available, but it is written asynchronously by the auth provider." -->

---

## 4. Verification

<!-- How was the root cause confirmed — not just that the fix worked, but that this was the actual cause? -->

<!-- Example: "Added a console.log immediately after signIn() returned — confirmed `session` was null. After adding `await` before the session read, the value was populated." -->

---

## 5. Fix

**Files changed:**
- `<!-- path -->` — <!-- one-line description of change -->

<!-- Brief description of the fix. Do not just say "added null check" — explain what invariant the fix restores. -->

---

## 6. Process Improvement

<!-- What addition to the development process ([development-process.md](../development-process.md)) would have prevented this bug from being introduced in the first place? -->

<!-- Example: "Phase 2 (Flow Mapping) now requires explicit documentation of async session availability per render. The flow-diagram template now includes a 'Server Action Return Cases' table that forces this to be thought through before implementation." -->

**Process change made:** <!-- "Updated templates/flow-diagram.md section 2" / "Added to Phase 1 checklist" / "None required — existing process covered this" -->

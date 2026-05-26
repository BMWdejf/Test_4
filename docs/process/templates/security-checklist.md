# Security Pre-Commit Checklist

Run through this checklist before every `git commit`. Every item is mandatory.

**Task:** <!-- one-line description -->
**Date:** <!-- YYYY-MM-DD -->

---

## 1. Secrets in Version Control

- [ ] No `.env` or `.env.*` files staged (`git status` shows none)
- [ ] No API keys, tokens, passwords, or private keys appear in any staged file
- [ ] `.gitignore` covers `.env`, `.env.local`, `.env.*.local`

```bash
# Verify no secrets are staged:
git diff --cached | grep -iE "(password|secret|token|key|api_key|private)" | grep "^\+" | grep -v "TODO\|example\|placeholder"
```

---

## 2. Server-Only Values

- [ ] Auth secrets (`AUTH_SECRET`, session keys) are in `.env` only, never in `NEXT_PUBLIC_*` variables
- [ ] Database connection strings are server-side only
- [ ] Any new server-only module uses `import "server-only"` at the top
- [ ] No `NEXT_PUBLIC_*` variable exposes sensitive data

---

## 3. Access Control (Server-Side Enforcement)

- [ ] Authentication checks in route handlers / Server Components use server-side session validation
- [ ] No feature is gated only by a client-side `if (user)` check
- [ ] Role or permission checks happen in server actions / API routes, not in UI rendering logic
- [ ] Middleware protects routes that require authentication (does not rely on client redirect alone)

---

## 4. Environment Variable Safety

- [ ] No `process.env.VARIABLE!` non-null assertions — variables are validated at startup
- [ ] Missing required variables cause a descriptive startup error, not a silent `undefined`
- [ ] Optional variables have safe fallback defaults

---

## 5. Input Validation

- [ ] All user-provided data entering server actions or API endpoints is validated/sanitized
- [ ] No raw user input is passed to database queries without parameterization
- [ ] File upload paths (if any) do not allow path traversal

---

## Sign-off

- [ ] All items above checked
- [ ] No security exceptions — if one is required, document it in the PR description with justification

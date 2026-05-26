# Dependency Audit

Complete this form before adding or updating any third-party package.

**Package name:** <!-- e.g. next-auth -->
**Version:** <!-- e.g. 5.0.0-beta.25 -->
**Date:** <!-- YYYY-MM-DD -->
**Task:** <!-- related task or issue -->

---

## 1. Module Format

**Distribution format:**
- [ ] ES Modules (`"type": "module"` in package.json, uses `import/export`)
- [ ] CommonJS (uses `require()`, no `"type"` field or `"type": "commonjs"`)
- [ ] Dual (ships both CJS and ESM)

**How verified:** <!-- e.g. "inspected node_modules/pkg/dist/index.js — contains require() calls" -->

**If CJS: added to `transpilePackages`?**
- [ ] Yes — added `"package-name"` to `transpilePackages` in `apps/www/next.config.ts`
- [ ] Not required (ESM or dual)

---

## 2. API Signature Verification

**Source of truth used:**
- [ ] `.d.ts` type definitions in `node_modules/package-name/dist/` or `node_modules/package-name/types/`
- [ ] Source TypeScript files (if package ships source)
- [ ] README only ← **not acceptable** — documentation may be outdated

**Key APIs used in this task and their verified signatures:**

| Function / Export | Verified Signature | Source File |
|---|---|---|
| <!-- e.g. `signIn` --> | <!-- e.g. `(provider?: string, options?: SignInOptions) => Promise<void>` --> | <!-- e.g. `node_modules/next-auth/dist/index.d.ts:42` --> |

---

## 3. Peer Dependencies

Run after installation:
```bash
bin/loci pnpm install 2>&1 | grep -i "peer\|warn"
```

**Output:**
```
<!-- paste output here, or "none" -->
```

**Unresolved warnings:** <!-- list or "none" -->

**Resolution taken:** <!-- e.g. "added @types/react@19 to devDependencies" or "N/A" -->

---

## 4. Compatibility Assessment

**Compatible with Next.js + Turbopack?**
- [ ] Yes
- [ ] Yes, after adding to `transpilePackages`
- [ ] Unknown — requires runtime verification
- [ ] No — do not use (note alternative: <!-- ... -->)

**Notes:**
<!-- Any caveats, version constraints, or known issues -->

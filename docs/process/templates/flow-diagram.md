# Flow & Architecture Map

Complete this before implementing any task that involves routing, authentication, or server/client boundaries.

**Feature / Task:** <!-- e.g. "Authentication flow — sign in, redirect, session handling" -->
**Date:** <!-- YYYY-MM-DD -->
**Task:** <!-- related task or issue -->

---

## 1. Navigation / Redirect Diagram

Map every possible path. Use Mermaid syntax or attach an image.

```mermaid
flowchart TD
    A[User visits /login] --> B{Authenticated?}
    B -->|Yes| C[Redirect to /dashboard]
    B -->|No| D[Show login form]
    D --> E{Submit credentials}
    E -->|Valid| F[Create session]
    F --> G{Email verified?}
    G -->|Yes| C
    G -->|No| H[Redirect to /verify-email]
    E -->|Invalid| I[Show error, stay on /login]
    E -->|Server error| J[Show generic error]
```

**All outcomes covered:**
- [ ] Success path
- [ ] Partial success (e.g. authenticated but email unverified)
- [ ] Error paths (invalid input, server error, network error)
- [ ] Edge cases: <!-- list any non-obvious states -->

---

## 2. Server Action Return Cases

For each server action involved, define what happens on every return:

| Server Action | Return Case | Client Behaviour |
|---|---|---|
| <!-- e.g. `signIn()` --> | `{ success: true }` | <!-- e.g. redirect to /dashboard --> |
| <!-- e.g. `signIn()` --> | `{ error: "InvalidCredentials" }` | <!-- e.g. show inline error --> |
| <!-- e.g. `signIn()` --> | `{ error: "EmailNotVerified" }` | <!-- e.g. redirect to /verify-email --> |
| <!-- e.g. `signIn()` --> | throws / network error | <!-- e.g. show toast, stay on page --> |

---

## 3. Server / Client Boundary

| Module / File | Boundary | Reason |
|---|---|---|
| <!-- e.g. `app/login/page.tsx` --> | Server Component | <!-- reads session, no interactivity --> |
| <!-- e.g. `app/login/_components/login-form.tsx` --> | Client Component | <!-- uses `useState`, form submission --> |
| <!-- e.g. `lib/auth/actions.ts` --> | Server-only | <!-- accesses DB, never ships to client --> |

---

## 4. Dead-End State Check

- [ ] Every page has a clear forward path (no UI dead ends)
- [ ] No infinite redirect loops possible (e.g. `/login` → `/dashboard` → `/login`)
- [ ] Every error state has a recovery action for the user
- [ ] All unreachable states identified: <!-- list or "none" -->

---

## 5. Notes

<!-- Any assumptions, open questions, or deferred decisions -->

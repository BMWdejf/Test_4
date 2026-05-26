# Design Tokens Reference

This document is the **single source of truth** for all active design values in Loci. Every value maps to a CSS custom property in `apps/www/src/app/globals.css` and, where established, to a Figma node in the approved design file.

**Design system:** shadcn/ui (New York style), Tailwind CSS v4
**Figma file:** `https://www.figma.com/design/70zjRaBnFJZmzu0xlaG1M3/`
**Figma page:** Visual Design (node `429:843`)
**Last updated:** 2026-05-26

> **Rules:**
> - Tokens are **frozen** once established. They may be extended, never replaced without an explicit Figma update.
> - All values use the [OKLCH color space](https://oklch.com/) for perceptual uniformity.
> - Dark mode values are provided for every color token.
> - When a Figma node ID is listed, the Figma value is authoritative. The CSS value must match.

---

## Key Figma Screens

| Screen | Figma Node ID | URL |
|---|---|---|
| Home Page (desktop) | `429:939` | `https://www.figma.com/design/70zjRaBnFJZmzu0xlaG1M3/?node-id=429-939` |
| Collection Page | `477:2329` | `https://www.figma.com/design/70zjRaBnFJZmzu0xlaG1M3/?node-id=477-2329` |
| Product Detail Page | `475:3086` | `https://www.figma.com/design/70zjRaBnFJZmzu0xlaG1M3/?node-id=475-3086` |
| Login | `480:4863` | `https://www.figma.com/design/70zjRaBnFJZmzu0xlaG1M3/?node-id=480-4863` |
| Create Account | `482:9957` | `https://www.figma.com/design/70zjRaBnFJZmzu0xlaG1M3/?node-id=482-9957` |
| Blog Page | `482:11892` | `https://www.figma.com/design/70zjRaBnFJZmzu0xlaG1M3/?node-id=482-11892` |
| Contact Page | `485:13488` | `https://www.figma.com/design/70zjRaBnFJZmzu0xlaG1M3/?node-id=485-13488` |
| About Us Page | `495:7706` | `https://www.figma.com/design/70zjRaBnFJZmzu0xlaG1M3/?node-id=495-7706` |
| My Account | `503:13834` | `https://www.figma.com/design/70zjRaBnFJZmzu0xlaG1M3/?node-id=503-13834` |
| Favourites | `553:25718` | `https://www.figma.com/design/70zjRaBnFJZmzu0xlaG1M3/?node-id=553-25718` |

---

## Color Tokens

### Surface Colors

| CSS Variable | Tailwind | Light Value | Dark Value | Figma Node | Notes |
|---|---|---|---|---|---|
| `--background` | `bg-background` | `oklch(1 0 0)` (#FFFFFF) | `oklch(0.145 0 0)` (#1A1A1A) | TBD | Page background |
| `--foreground` | `text-foreground` | `oklch(0.145 0 0)` (#1A1A1A) | `oklch(0.985 0 0)` (#F7F7F7) | TBD | Default text |
| `--card` | `bg-card` | `oklch(1 0 0)` (#FFFFFF) | `oklch(0.205 0 0)` (#282828) | TBD | Card surface |
| `--card-foreground` | `text-card-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | TBD | Text on cards |
| `--popover` | `bg-popover` | `oklch(1 0 0)` | `oklch(0.205 0 0)` | TBD | Popover/dropdown surface |
| `--popover-foreground` | `text-popover-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | TBD | Text in popovers |

### Brand Colors

| CSS Variable | Tailwind | Light Value | Dark Value | Figma Node | Notes |
|---|---|---|---|---|---|
| `--primary` | `bg-primary` | `oklch(0.205 0 0)` (#282828) | `oklch(0.922 0 0)` (#E8E8E8) | TBD | Primary actions, buttons |
| `--primary-foreground` | `text-primary-foreground` | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` | TBD | Text on primary |
| `--secondary` | `bg-secondary` | `oklch(0.97 0 0)` (#F5F5F5) | `oklch(0.269 0 0)` (#363636) | TBD | Secondary actions |
| `--secondary-foreground` | `text-secondary-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` | TBD | Text on secondary |
| `--accent` | `bg-accent` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | TBD | Highlights, hover states |
| `--accent-foreground` | `text-accent-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` | TBD | Text on accent |

### Semantic Colors

| CSS Variable | Tailwind | Light Value | Dark Value | Figma Node | Notes |
|---|---|---|---|---|---|
| `--destructive` | `bg-destructive` / `text-destructive` | `oklch(0.577 0.245 27.325)` (red) | `oklch(0.704 0.191 22.216)` | TBD | Errors, delete actions |
| `--muted` | `bg-muted` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | TBD | Disabled states, subtle bg |
| `--muted-foreground` | `text-muted-foreground` | `oklch(0.556 0 0)` (#737373) | `oklch(0.708 0 0)` (#ABABAB) | TBD | Placeholder text, captions |

### UI Structure

| CSS Variable | Tailwind | Light Value | Dark Value | Notes |
|---|---|---|---|---|
| `--border` | `border-border` | `oklch(0.922 0 0)` (#E8E8E8) | `oklch(1 0 0 / 10%)` | Dividers, input borders |
| `--input` | (input styling) | `oklch(0.922 0 0)` | `oklch(1 0 0 / 15%)` | Input field borders |
| `--ring` | `ring-ring` | `oklch(0.708 0 0)` (#ABABAB) | `oklch(0.556 0 0)` | Focus ring |

### Chart Colors

| CSS Variable | Light Value | Dark Value | Notes |
|---|---|---|---|
| `--chart-1` | `oklch(0.646 0.222 41.116)` (orange) | `oklch(0.488 0.243 264.376)` (blue) | |
| `--chart-2` | `oklch(0.6 0.118 184.704)` (teal) | `oklch(0.696 0.17 162.48)` (green) | |
| `--chart-3` | `oklch(0.398 0.07 227.392)` (dark blue) | `oklch(0.769 0.188 70.08)` (yellow) | |
| `--chart-4` | `oklch(0.828 0.189 84.429)` (yellow) | `oklch(0.627 0.265 303.9)` (purple) | |
| `--chart-5` | `oklch(0.769 0.188 70.08)` (amber) | `oklch(0.645 0.246 16.439)` (coral) | |

### Sidebar Colors

| CSS Variable | Light Value | Dark Value |
|---|---|---|
| `--sidebar` | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` |
| `--sidebar-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` |
| `--sidebar-primary` | `oklch(0.205 0 0)` | `oklch(0.488 0.243 264.376)` |
| `--sidebar-primary-foreground` | `oklch(0.985 0 0)` | `oklch(0.985 0 0)` |
| `--sidebar-accent` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` |
| `--sidebar-accent-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` |
| `--sidebar-border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` |
| `--sidebar-ring` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` |

---

## Border Radius

| CSS Variable | Tailwind | Value | Notes |
|---|---|---|---|
| `--radius` | `rounded-lg` | `0.625rem` (10px) | Base radius |
| `--radius-sm` | `rounded-sm` | `calc(--radius - 4px)` = 6px | Small elements |
| `--radius-md` | `rounded-md` | `calc(--radius - 2px)` = 8px | Medium elements |
| `--radius-lg` | `rounded-lg` | `0.625rem` = 10px | Standard cards |
| `--radius-xl` | `rounded-xl` | `calc(--radius + 4px)` = 14px | Large elements |

---

## Typography

| CSS Variable | Value | Notes |
|---|---|---|
| `--font-sans` | Geist Sans (via `next/font/google`) | Body text, UI |
| `--font-mono` | Geist Mono (via `next/font/google`) | Code blocks |

> Typography scale (size, weight, line height) is defined by Tailwind's type scale. Specific heading and body sizes per screen are documented in the Figma consultation record for each page.

---

## Adding New Tokens

1. Establish the value in the Figma file first (get designer approval).
2. Add the Figma node ID and value to this document.
3. Add the CSS custom property to `apps/www/src/app/globals.css` under the correct section.
4. Add the Tailwind mapping in the `@theme inline` block if needed.
5. Update this document's "Last updated" date.

Never add a CSS variable that is not present in this document.

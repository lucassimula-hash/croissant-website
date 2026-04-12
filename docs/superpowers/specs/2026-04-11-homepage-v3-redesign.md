# Croissant Homepage v3 — Visual Redesign Spec

## Summary

Strip the v2 homepage down to a pure neutral, Voiceflow-inspired aesthetic. Same section structure, completely new visual treatment. The logo gradient is the only color on the entire page. Everything else is black, white, and grey.

## Design Principles

1. **The product is the design.** No atmospheric effects, no decorative gradients, no brand-tinted shadows. The browser window showing the widget in context IS the visual.
2. **Neutral everything.** One color system: grey scale. The logo gradient earns all the more attention because it's alone.
3. **Typography does the work.** Inter medium/semibold, tight tracking on headlines, generous spacing between sections. No serif, no display font.
4. **Less is the point.** If removing an element doesn't hurt comprehension, remove it.

---

## Color Palette

All colors use Tailwind Gray (cool neutral). No warm tinting, no brand-accent color anywhere except the logo SVG.

### Backgrounds

| Token | Hex | Usage |
|---|---|---|
| `--surface-0` | `#FAFAFA` | Page background (default) |
| `--surface-1` | `#F4F4F5` | Elevated sections (HIW, FAQ) — Tailwind zinc-100 |
| `--surface-2` | `#FFFFFF` | Floating elements (browser window, cards, CTA card) |

### Text

| Token | Hex | Contrast on #FAFAFA | Usage |
|---|---|---|---|
| `--text-primary` | `#111111` | 18.1:1 | Headlines, titles, primary body |
| `--text-secondary` | `#6B7280` | 5.2:1 AA | Subheadlines, descriptions, body copy |
| `--text-tertiary` | `#9CA3AF` | 3.0:1 (large text only) | Labels, captions, metadata, compat strip |

### Borders

| Token | Hex | Usage |
|---|---|---|
| `--border-subtle` | `#E5E7EB` | Card borders, section dividers, hairlines |
| `--border-strong` | `#D1D5DB` | Input borders, active states |

### Interactive

| Element | Default | Hover | Active |
|---|---|---|---|
| Primary CTA | `bg: #111` / `text: #fff` | `translateY(-1px)` + shadow-md | `translateY(0)` |
| Secondary CTA | `bg: transparent` / `border: #D1D5DB` / `text: #111` | `bg: #F4F4F5` | `bg: #E5E7EB` |
| Text link | `color: #6B7280` | `color: #111` | — |
| Focus ring | `outline: 2px solid #111` / `offset: 3px` | — | — |

**No brand-accent color** is used for interactive states. Focus rings, hover states, and active states all use `#111` or grey scale. The logo gradient is purely decorative and never appears on interactive elements.

---

## Typography

### Font

**Inter** — single font family for the entire site. Loaded from Google Fonts.

```
Inter weights: 400 (regular), 500 (medium), 600 (semibold)
```

Drop weight 700 (bold) — not used. Drop PP Editorial New entirely — remove the Fontshare `<link>` and the `--font-display` token.

### Type Scale

All headings use `font-weight: 600` (semibold) with tight letter-spacing. Body uses `font-weight: 400` (regular). Labels use `font-weight: 500` (medium).

| Token | Size | Line-height | Letter-spacing | Weight | Usage |
|---|---|---|---|---|---|
| `--display-2xl` | `clamp(2.5rem, 1.75rem + 3vw, 3.5rem)` | 1.08 | -0.035em | 600 | Hero H1 only (40→56px) |
| `--display-xl` | `clamp(2rem, 1.5rem + 2vw, 2.75rem)` | 1.1 | -0.03em | 600 | Section H2 (32→44px) |
| `--display-lg` | `clamp(1.625rem, 1.375rem + 1vw, 2rem)` | 1.15 | -0.02em | 600 | Feature card titles, FAQ questions (26→32px) |
| `--display-md` | `clamp(1.375rem, 1.25rem + 0.5vw, 1.625rem)` | 1.2 | -0.015em | 600 | Problem numbers, trust titles (22→26px) |
| `--display-sm` | `1.125rem` | 1.3 | -0.01em | 600 | Sub-headings (18px, fixed) |
| `--text-lg` | `1.0625rem` | 1.6 | 0 | 400 | Subheadlines (17px) |
| `--text-md` | `1rem` | 1.6 | 0 | 400 | Body paragraphs (16px) |
| `--text-sm` | `0.875rem` | 1.5 | 0 | 400 | Proof rail, card descriptions (14px) |
| `--text-xs` | `0.75rem` | 1.5 | 0 | 500 | Labels, metadata, compat strip (12px) |

### Label Style (section eyebrows)

```css
font-size: 0.75rem;       /* 12px */
font-weight: 500;
letter-spacing: 0.06em;
text-transform: uppercase;
color: var(--text-tertiary);  /* #9CA3AF — grey, NOT red */
```

**Section labels are grey, not red.** No accent color on labels — they are functional wayfinding, not decoration.

---

## Shadows

Minimal, neutral, nearly invisible. No color tinting whatsoever.

| Token | Value | Usage |
|---|---|---|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.04)` | Cards at rest, nav items |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)` | Cards on hover, CTA hover |
| `--shadow-lg` | `0 12px 32px -8px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.04)` | Browser window, CTA card |

**`--shadow-brand` is deleted.** No brand-tinted shadow anywhere.

---

## Spacing

Same 4pt scale as v2. No changes.

```
--space-2xs: 4px    --space-xs: 8px     --space-sm: 12px
--space-md: 16px    --space-lg: 24px    --space-xl: 32px
--space-2xl: 48px   --space-3xl: 64px   --space-4xl: 96px
--space-5xl: 128px
```

---

## Radii

Slightly tighter than v2 to match the cleaner aesthetic.

| Token | Value | Usage |
|---|---|---|
| `--radius-xs` | `4px` | Small UI elements |
| `--radius-sm` | `8px` | Buttons, small cards, icon boxes |
| `--radius-md` | `12px` | Cards, browser window, widget |
| `--radius-lg` | `16px` | Large cards, CTA card |
| `--radius-xl` | `20px` | — reserved — |
| `--radius-pill` | `999px` | CTAs, nav buttons, badges |

---

## Section-by-Section Spec

### Nav

- **Position:** sticky, transparent at top, `backdrop-filter: blur(12px)` + `bg: rgba(250,250,250,0.8)` + hairline border on scroll
- **Height:** 56px content + 12px padding top/bottom = 80px total
- **Logo:** gradient SVG mark (existing) + "Croissant" wordmark in Inter semibold 15px, `#111`
- **Links:** Inter medium 13px, `--text-secondary`, hover `--text-primary`
- **CTA:** "Get started" — pill, `bg: #111`, `text: #fff`, Inter semibold 13px
- **Login:** Inter medium 13px, `--text-secondary`, hover `--text-primary`
- **Scroll state class:** `.is-scrolled` triggered at `scrollY > 8`
- **Focus ring:** `outline: 2px solid #111; outline-offset: 3px;`
- **Mobile (≤640px):** center links hidden

### Hero

- **Layout:** centered, single column, max-width 580px for text block
- **Badge:** pill with border `#E5E7EB`, text `--text-tertiary`, "Now in public beta" — 12px medium
- **H1:** `--display-2xl` (40→56px), semibold, `#111`, tight tracking `-0.035em`, line-height 1.08. Copy: "Your website talks. Your calendar fills." (or keep existing "Stop waiting for inbound. Create it." — user to confirm)
- **Subheadline:** `--text-lg` (17px), `--text-secondary`, max-width 440px. Copy: existing subheadline preserved.
- **CTA row:** two buttons side by side
  - Primary: "Start free" or "Join the Beta" — pill, `bg: #111`, `text: #fff`
  - Secondary: "Watch demo" or "See how it works" — pill, `bg: transparent`, `border: #D1D5DB`, `text: #111`
- **Browser window:** full-width (max 660px), centered below CTAs with 48px gap
  - Chrome bar: dots (red/yellow/green) + URL bar `yourcompany.com` in grey
  - Interior: 2-column — left = wireframe skeleton of a generic site, right = Croissant widget popup showing a 3-message conversation (bot initiates → visitor replies → bot books)
  - Shadow: `--shadow-lg`
  - Border: `1px solid #E5E7EB`
  - Radius: `--radius-md` (12px)
- **Proof items:** removed from hero. Compat strip only.
- **Compat strip:** "Webflow · Framer · WordPress · Custom code" in `--text-tertiary` 11px, dot separators in `#D1D5DB`. Centered, 20px below browser window.
- **Padding:** 96px top, 128px bottom

### Problem

- **Background:** `--surface-0` (`#FAFAFA`)
- **Padding:** 128px top/bottom
- **Header:** left-aligned, max-width 40rem
  - Section label: "PROBLEM" — grey uppercase 12px medium (NOT red)
  - H2: `--display-xl`, semibold, `#111`
- **Blocks:** 3-column grid, gap 48px
  - Numbers "01/02/03": `--display-md`, semibold, `--text-tertiary` (grey, NOT red)
  - Titles: `--display-sm` (18px), semibold, `#111`
  - Body: `--text-md`, regular, `--text-secondary`
  - No cards, no icons, no borders
- **Responsive (≤900px):** 1 column

### How It Works

- **Background:** `--surface-1` (`#F4F4F5`) — creates alternation
- **Border:** `1px solid #E5E7EB` top and bottom
- **Padding:** 128px top/bottom
- **Header:** left-aligned, max-width 40rem
  - Section label: "HOW IT WORKS" — grey uppercase
  - H2: `--display-xl`, semibold, `#111`
  - Subheadline: `--text-lg`, `--text-secondary`
- **Cards:** 3-column grid, gap 32px
  - Illustration container: `aspect-ratio: 4/3`, `bg: #fff`, `border: 1px solid #E5E7EB`, `radius: 12px`, `shadow: --shadow-sm`. Images from `Brand_assets/` (unchanged).
  - Step label: "01/02/03" — 12px, medium, `--text-tertiary`, uppercase
  - Card text: `--text-md`, `--text-secondary`. Highlight keyword in `#111` semibold.
- **Responsive (≤900px):** 1 column

### Features (Bento Grid)

- **Background:** `--surface-0` (`#FAFAFA`)
- **Padding:** 128px top/bottom
- **Header:** left-aligned, max-width 40rem
  - Section label: "FEATURES" — grey uppercase
  - H2: `--display-xl`, semibold, `#111`
  - Subheadline: `--text-lg`, `--text-secondary`
- **Grid:** 3 columns, auto-rows minmax(240px, auto), gap 24px
  - **Card 1 (Dashboard):** spans 2 cols + 2 rows. `bg: #fff`, `border: #E5E7EB`, `radius: --radius-lg`, `shadow: --shadow-sm`. Dashboard image inside a bordered inner frame. Title + text at bottom.
  - **Cards 2, 3 (Lead qualification, Booking):** 1×1. `bg: #fff`, same border/radius/shadow. Small 44×44 icon box (`bg: #F4F4F5`, `border: #E5E7EB`, `radius: 8px`) with stroke icon in `#111` (NOT brand-accent). Title + text.
  - **Card 4 (Always on):** 1×1. `bg: #fff`. Large "24/7" in `--display-xl` size, `--text-tertiary` color (grey, NOT red). Title "Always on" + text.
- **Hover:** `translateY(-2px)` + `--shadow-md`. Only animate `transform` and `box-shadow`.
- **Responsive (≤900px):** 1 column, all cards span 1

### Trust

- **Background:** `--surface-0` (`#FAFAFA`)
- **Padding:** 128px top/bottom
- **Header:** left-aligned, max-width 40rem
  - Section label: "TRUST" — grey uppercase
  - H2: `--display-xl`, semibold, `#111`
  - Subheadline: `--text-lg`, `--text-secondary`
- **Blocks:** 3-column grid, gap 48px
  - Mark: 8px circle, `bg: #D1D5DB` (neutral grey dot, NOT gradient, NOT brand-accent). `box-shadow: 0 0 0 3px #E5E7EB` as subtle halo.
  - Title: `<h3>`, `--display-sm`, semibold, `#111`
  - Body: `--text-md`, regular, `--text-secondary`
  - No cards, no borders
- **Responsive (≤900px):** 1 column

### FAQ

- **Background:** `--surface-1` (`#F4F4F5`) — matches HIW for rhythm alternation
- **Border:** `1px solid #E5E7EB` top and bottom
- **Padding:** 128px top/bottom
- **Layout:** 2-column grid (`1fr 1.4fr`), gap 64px
  - **Left:** sticky header (top: 100px)
    - Section label: "FAQ" — grey uppercase
    - H2: `--display-xl`, semibold, `#111`
    - Sub: `--text-md`, `--text-secondary`
  - **Right:** accordion
    - Item borders: `1px solid #E5E7EB` between items (top border on first, bottom border on each)
    - Question: `--display-lg` (Inter semibold, NOT serif), `#111`, padding 24px vertical
    - Icon: `+` character, `--text-secondary`, rotates 45° to `×` on open. Transition: 200ms ease-out-quart. On open: color stays `--text-secondary` (NOT brand-accent).
    - Answer: `grid-template-rows: 0fr → 1fr` transition, 420ms ease-out-expo
    - Answer text: `--text-md`, `--text-secondary`, padding-bottom 24px when open
    - ARIA: `aria-expanded`, `aria-controls` on each button
    - One item open at a time
- **Responsive (≤900px):** 1 column

### CTA

- **Background:** `--surface-0` (`#FAFAFA`)
- **Padding:** 96px top, 128px bottom
- **Card:**
  - `bg: #fff`, `border: 1px solid #E5E7EB`, `radius: --radius-lg` (16px)
  - `shadow: --shadow-lg`
  - Padding: 96px vertical, 48px horizontal
  - Centered content
  - **No `::before` halo. No gradient effect. No `overflow: hidden`.**
- **Logo:** existing gradient SVG, 48px, centered
- **H2:** `--display-xl`, semibold, `#111`, max-width 24ch
- **Subheadline:** `--text-lg`, `--text-secondary`, max-width 42ch
- **CTA button:** same primary pill as hero — `bg: #111`, `text: #fff`

### Footer

- **Background:** `--surface-0` (`#FAFAFA`)
- **Border-top:** `1px solid #E5E7EB`
- **Padding:** 96px top, 32px bottom
- **Grid:** `1.4fr 1fr 1fr 1fr`, gap 48px
  - Brand column: logo + wordmark in Inter semibold (NOT serif), lang switch
  - Column titles: 12px medium uppercase `--text-tertiary`
  - Links: 14px regular `--text-secondary`, hover `--text-primary`
- **Bottom bar:** hairline border, 12px `--text-tertiary`, copyright + credit
- **Responsive (≤900px):** 2-column grid. (≤600px): brand col spans full width, bottom bar stacks vertical.

---

## Motion

Unchanged from v2 except:
- `--dur-normal` stays at `200ms`
- `--dur-slow` stays at `420ms` (FAQ accordion only)
- Remove the hero entrance stagger JS if present (no animation in v3)
- `prefers-reduced-motion` block stays in tokens.css

---

## What Gets Deleted from v2

1. **PP Editorial New** — remove Fontshare `<link>`, remove `--font-display` token, replace all `font-family: var(--font-display)` with `font-family: var(--font-body)` (or just `inherit` since body sets Inter)
2. **`--shadow-brand`** — delete entirely
3. **`--brand-accent`** and **`--brand-accent-soft`** — delete from tokens. No element uses accent color.
4. **`--brand-gradient-radial`** and **`--brand-gradient-linear`** — delete from tokens. The logo gradient is hardcoded in SVG `<defs>`, not via CSS variables.
5. **`.hero-bg-orb`** — already deleted in quieting pass. Confirm gone.
6. **`.cta-card::before`** — already deleted. Confirm gone.
7. **Trust marks gradient** — already changed to solid. Now change to neutral grey.
8. **Hero proof rail** — remove (compat strip is enough). Delete `.hero-proof-rail` markup and CSS.
9. **Section label red color** — change from `color: var(--brand-accent)` to `color: var(--text-tertiary)` on all `.section-label` rules.
10. **Problem numbers red** — change to `--text-tertiary`
11. **Feature card icons brand-accent** — change to `color: #111`
12. **FAQ icon open state** — change from `color: var(--brand-accent)` to `color: var(--text-secondary)` (stays grey)

## What Gets Added

1. **Hero badge** — `<div class="hero-badge">Now in public beta</div>` — pill with grey border
2. **Hero secondary CTA** — "Watch demo" or "See how it works" ghost button next to the primary
3. **Hero browser window** — new markup: `.hero-browser` containing a chrome bar + 2-column interior (site skeleton + widget mock)

## What Stays Unchanged

- All section structure (order, HTML nesting, container pattern)
- All copy (headlines, body text, FAQ Q&As) — except hero H1 which the user may want to change (flag as open question)
- All image sources (`Brand_assets/` PNGs)
- All link URLs and mailto addresses
- Nav scroll listener JS (`.is-scrolled` at 8px)
- FAQ accordion JS (`.is-open`, `aria-expanded`, `aria-controls`)
- Logo SVG with gradient `<defs>` (throughout the page)
- `.container` max-width and padding tokens
- Spacing scale
- Z-index scale
- `prefers-reduced-motion` block

---

## Open Questions (resolve before implementation)

1. **Hero H1 copy:** keep "Stop waiting for inbound. Create it." or change to "Your website talks. Your calendar fills." (shown in mood board)? User to confirm.
2. **Secondary CTA label:** "Watch demo" or "See how it works"? Either works. User to confirm.
3. **Primary CTA label:** keep "Join the Beta" or change to "Get started" / "Start free"? User to confirm.
4. **Hero badge:** "Now in public beta" — is this accurate? Is it still beta? User to confirm.
5. **Browser window widget conversation:** keep the existing 4-message chat from v2, or use the 3-message version from the mood board (bot initiates proactively)? User to confirm which reads better as a product demo.

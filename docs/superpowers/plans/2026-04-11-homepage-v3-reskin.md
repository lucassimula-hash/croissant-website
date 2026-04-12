# Croissant Homepage v3 Reskin — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reskin the v2 homepage to a pure neutral Voiceflow-inspired aesthetic — grey scale only, Inter everywhere, no serif, no brand-accent color, no effects. Same section structure.

**Architecture:** 4 tasks touching 2 files (`tokens.css` + `index.html`). Task 1 rewrites the design tokens. Task 2 restructures the hero (new centered layout + browser window). Task 3 sweeps all remaining sections to apply the new palette/typo. Task 4 is the polish pass.

**Tech Stack:** Static `index.html` + Tailwind CDN + `tokens.css`. Dev server at http://localhost:3000 via `node serve.mjs`. Screenshots via `node screenshot.mjs http://localhost:3000 <label>`.

**Spec:** `docs/superpowers/specs/2026-04-11-homepage-v3-redesign.md`

**Worktree:** `/Users/lucassimula/Desktop/work/Croissant/Website/.claude/worktrees/vibrant-matsumoto`
**Branch:** `website-v2`

---

## File Structure

**Files modified:**
- `tokens.css` — full rewrite (Task 1)
- `index.html` — `<head>` font links + `<style>` CSS + hero markup + minor markup tweaks (Tasks 2–4)

**Files NOT modified:** `Brand_assets/`, `components/`, `.next/`, `serve.mjs`, `screenshot.mjs`

**Commit strategy:** one commit per task.

---

## Task 1: Rewrite tokens.css — pure neutral palette

**Files:**
- Modify: `tokens.css` (full rewrite)
- Modify: `index.html` lines 10–14 (font `<link>` tags in `<head>`)

- [ ] **Step 1: Rewrite `tokens.css`**

Replace the entire content of `tokens.css` with:

```css
/**
 * Croissant — Design Tokens v3
 * Pure neutral. Grey scale. Inter only. Logo gradient = sole color.
 */

:root {
  /* ── Surfaces ─────────────────────────────────── */
  --surface-0: #FAFAFA;   /* page background */
  --surface-1: #F4F4F5;   /* elevated sections (HIW, FAQ) — zinc-100 */
  --surface-2: #FFFFFF;   /* floating: cards, browser window, CTA card */

  /* ── Text ─────────────────────────────────────── */
  --text-primary:   #111111;
  --text-secondary: #6B7280;
  --text-tertiary:  #9CA3AF;

  /* ── Borders ──────────────────────────────────── */
  --border-subtle: #E5E7EB;
  --border-strong: #D1D5DB;

  /* ── Shadows (minimal, neutral) ───────────────── */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04);
  --shadow-lg: 0 12px 32px -8px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04);

  /* ── Radii ────────────────────────────────────── */
  --radius-xs:  4px;
  --radius-sm:  8px;
  --radius-md:  12px;
  --radius-lg:  16px;
  --radius-xl:  20px;
  --radius-pill: 999px;

  /* ── Spacing (4pt scale, unchanged) ───────────── */
  --space-2xs:  4px;
  --space-xs:   8px;
  --space-sm:   12px;
  --space-md:   16px;
  --space-lg:   24px;
  --space-xl:   32px;
  --space-2xl:  48px;
  --space-3xl:  64px;
  --space-4xl:  96px;
  --space-5xl:  128px;

  /* ── Typography — Inter only ──────────────────── */
  --font-body:
    "Inter",
    ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
    "Segoe UI", sans-serif;

  --fw-regular:   400;
  --fw-medium:    500;
  --fw-semibold:  600;

  /* Display scale (fluid, semibold, tight tracking) */
  --display-2xl: clamp(2.5rem, 1.75rem + 3vw, 3.5rem);     /* 40 → 56 */
  --display-xl:  clamp(2rem, 1.5rem + 2vw, 2.75rem);        /* 32 → 44 */
  --display-lg:  clamp(1.625rem, 1.375rem + 1vw, 2rem);     /* 26 → 32 */
  --display-md:  clamp(1.375rem, 1.25rem + 0.5vw, 1.625rem);/* 22 → 26 */
  --display-sm:  1.125rem;                                    /* 18, fixed */

  --display-lh-tight:  1.08;
  --display-lh-normal: 1.15;
  --display-ls-tight:  -0.035em;
  --display-ls-normal: -0.02em;

  /* Body scale (rem, fixed) */
  --text-lg:  1.0625rem;  /* 17 */
  --text-md:  1rem;       /* 16 */
  --text-sm:  0.875rem;   /* 14 */
  --text-xs:  0.75rem;    /* 12 */

  --body-lh-relaxed: 1.6;
  --body-lh-normal:  1.5;

  /* Label style */
  --label-size:   0.75rem;
  --label-ls:     0.06em;
  --label-weight: 500;

  /* ── Container ────────────────────────────────── */
  --container-max: 1200px;
  --container-pad: clamp(1rem, 2vw, 2rem);

  /* ── Motion ───────────────────────────────────── */
  --ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-out-expo:  cubic-bezier(0.16, 1, 0.3, 1);
  --dur-fast:   150ms;
  --dur-normal: 200ms;
  --dur-slow:   420ms;

  /* ── Z-index ──────────────────────────────────── */
  --z-base:   0;
  --z-raised: 10;
  --z-sticky: 30;
  --z-nav:    50;
  --z-modal:  100;
}

/* ── Reset & base ────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; }

html {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

body {
  margin: 0;
  background: var(--surface-0);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: var(--text-md);
  line-height: var(--body-lh-relaxed);
  text-wrap: pretty;
}

h1, h2, h3, h4, h5, h6 { text-wrap: balance; }
.tabular-nums { font-variant-numeric: tabular-nums; }

::selection {
  background: var(--text-primary);
  color: var(--surface-2);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

Key changes from v2 tokens:
- **Deleted:** `--brand-g-0` through `--brand-g-4`, `--brand-gradient-radial`, `--brand-gradient-linear`, `--brand-accent`, `--brand-accent-soft`, `--shadow-brand`, `--font-display`, `--fw-bold`
- **Palette:** warm `#FBFAF6` → cool `#FAFAFA`, warm cream `#F7F4ED` → zinc `#F4F4F5`, text greys shifted to Tailwind Gray
- **Shadows:** all neutral, no color tint, simpler (single layer on sm)
- **Radii:** tighter (24→16 on lg, 32→20 on xl)
- **Type scale:** reduced across all display sizes
- **`::selection`:** uses `#111` background instead of brand-accent red
- **No `--font-display`** — only `--font-body`

- [ ] **Step 2: Update font links in `index.html` `<head>`**

Find lines 10–14 in `index.html`:

```html
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://api.fontshare.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link href="https://api.fontshare.com/v2/css?f[]=editorial-new@400,500,700,800&display=swap" rel="stylesheet">
```

Replace with:

```html
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

Removed: Fontshare preconnect, PP Editorial New link, weight 700 from Inter.

- [ ] **Step 3: Screenshot & verify**

```bash
node screenshot.mjs http://localhost:3000 v3-t1-tokens
```

Expected: page loads with cooler grey background (#FAFAFA), all text in Inter, no serif anywhere. Layout may look slightly broken because section CSS still references deleted tokens — that's expected and fixed in Tasks 2–3.

- [ ] **Step 4: Commit**

```bash
git add tokens.css index.html
git commit -m "design(tokens-v3): pure neutral palette, Inter only, drop serif and brand colors"
```

---

## Task 2: Hero restructure — centered layout + browser window

**Files:**
- Modify: `index.html` — hero markup (lines ~1163–1234) + hero CSS (lines ~900–1010 region in `<style>`)

- [ ] **Step 1: Replace hero markup**

Find `<section id="hero">` (line 1163) through the closing `</section>` (around line 1234). Replace the entire section content with:

```html
  <!-- HERO -->
  <section id="hero">
    <div class="container">
      <div class="hero-inner">
        <h1>Your website talks.<br>Your calendar fills.</h1>
        <p class="hero-subheadline">Croissant is an AI sales agent that engages visitors, qualifies leads, and books demos — automatically.</p>
        <div class="hero-cta-row">
          <a href="mailto:nathan@frame-ux.com?subject=Join%20the%20Beta&body=Hi%2C%20I%27d%20like%20to%20join%20the%20Croissant%20beta!" class="btn-primary">Join the Beta</a>
        </div>
      </div>

      <!-- Browser window showing widget in context -->
      <div class="hero-browser" aria-hidden="true">
        <div class="hero-browser-chrome">
          <div class="hero-browser-dots">
            <span></span><span></span><span></span>
          </div>
          <div class="hero-browser-url">yourcompany.com</div>
        </div>
        <div class="hero-browser-body">
          <div class="hero-browser-site">
            <div class="hero-site-bar"></div>
            <div class="hero-site-h"></div>
            <div class="hero-site-p"></div>
            <div class="hero-site-p hero-site-p--short"></div>
            <div class="hero-site-btns">
              <div class="hero-site-btn hero-site-btn--dark"></div>
              <div class="hero-site-btn"></div>
            </div>
          </div>
          <div class="hero-widget">
            <div class="hero-widget-header">
              <span class="hero-widget-dot"></span> Croissant
            </div>
            <div class="hero-widget-messages">
              <div class="hero-widget-msg hero-widget-msg--bot">Hi! I see you're looking at our enterprise plan. Want me to walk you through it?</div>
              <div class="hero-widget-msg hero-widget-msg--visitor">Yes, what's included?</div>
              <div class="hero-widget-msg hero-widget-msg--bot">Great — let me book you a quick call with the team. When works best?</div>
            </div>
            <div class="hero-widget-input">
              <span>Type a message...</span>
              <div class="hero-widget-send">&#8593;</div>
            </div>
          </div>
        </div>
      </div>

      <div class="hero-compat" aria-label="Compatibility highlights">
        <span>Webflow</span>
        <span>Framer</span>
        <span>WordPress</span>
        <span>Custom code</span>
      </div>
    </div>
  </section>
```

Changes vs. v2:
- Layout is now **centered single-column**, not asymmetric grid
- H1 copy changed to "Your website talks. Your calendar fills."
- Subheadline changed per spec
- **Proof rail removed** (the `<ul class="hero-proof-rail">`)
- **Old chat widget removed** (the `<div class="hero-visual">` with `.hero-chat`)
- **New browser window added** (`.hero-browser` with chrome bar + site skeleton + widget mock)
- Compat strip simplified: removed `.hero-compat-label` "Works with" — just the platform names with dot separators via CSS
- Single CTA button (no secondary)
- The `<span class="shimmer-spark">` and `<span class="shimmer-backdrop">` inside `.btn-primary` are removed (v3 `.btn-primary` doesn't need them)

- [ ] **Step 2: Replace hero CSS**

Delete the entire hero CSS block in the `<style>` tag. This includes everything from `/* ══════════ HERO ══════════ */` through the end of the hero-compat responsive media query (roughly lines 900–1010, but search for the comment markers). Also delete all `.chat-*`, `.hero-chat`, `.hero-visual`, `.hero-proof-rail`, `.hero-bg-orb` rules if any remain.

Replace with:

```css
    /* ══════════ HERO ══════════ */
    #hero {
      padding: var(--space-4xl) 0 var(--space-5xl);
      text-align: center;
    }
    #hero .container {
      max-width: var(--container-max);
      margin: 0 auto;
      padding: 0 var(--container-pad);
    }
    .hero-inner {
      max-width: 580px;
      margin: 0 auto;
    }
    #hero h1 {
      font-size: var(--display-2xl);
      line-height: var(--display-lh-tight);
      letter-spacing: var(--display-ls-tight);
      font-weight: var(--fw-semibold);
      color: var(--text-primary);
      margin: 0 0 var(--space-md);
    }
    .hero-subheadline {
      font-size: var(--text-lg);
      line-height: var(--body-lh-relaxed);
      color: var(--text-secondary);
      max-width: 440px;
      margin: 0 auto var(--space-xl);
    }
    .hero-cta-row {
      display: flex;
      justify-content: center;
      gap: var(--space-sm);
      margin-bottom: var(--space-2xl);
    }

    /* Primary button (global) */
    .btn-primary {
      display: inline-flex;
      align-items: center;
      padding: 12px 22px;
      border-radius: var(--radius-pill);
      background: var(--text-primary);
      color: var(--surface-2);
      font-size: var(--text-sm);
      font-weight: var(--fw-semibold);
      text-decoration: none;
      box-shadow: var(--shadow-sm);
      transition: transform var(--dur-fast) var(--ease-out-quart),
                  box-shadow var(--dur-fast) var(--ease-out-quart);
    }
    .btn-primary:hover { transform: translateY(-1px); box-shadow: var(--shadow-md); }
    .btn-primary:active { transform: translateY(0); }
    .btn-primary:focus-visible { outline: 2px solid var(--text-primary); outline-offset: 3px; }
    .btn-primary .shimmer-spark,
    .btn-primary .shimmer-backdrop { display: none; }

    /* Browser window */
    .hero-browser {
      max-width: 660px;
      margin: 0 auto;
      background: var(--surface-2);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lg);
      overflow: hidden;
      pointer-events: none;
      user-select: none;
    }
    .hero-browser-chrome {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 14px;
      background: #F9FAFB;
      border-bottom: 1px solid var(--border-subtle);
    }
    .hero-browser-dots {
      display: flex;
      gap: 6px;
    }
    .hero-browser-dots span {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }
    .hero-browser-dots span:nth-child(1) { background: #EF4444; }
    .hero-browser-dots span:nth-child(2) { background: #F59E0B; }
    .hero-browser-dots span:nth-child(3) { background: #22C55E; }
    .hero-browser-url {
      flex: 1;
      background: var(--surface-1);
      border-radius: 6px;
      padding: 4px 12px;
      font-size: 11px;
      color: var(--text-tertiary);
    }
    .hero-browser-body {
      display: grid;
      grid-template-columns: 1fr 240px;
      gap: 20px;
      padding: 24px;
    }
    @media (max-width: 600px) {
      .hero-browser-body { grid-template-columns: 1fr; }
    }

    /* Wireframe site skeleton */
    .hero-browser-site { text-align: left; }
    .hero-site-bar {
      width: 100px;
      height: 8px;
      background: var(--surface-1);
      border-radius: 4px;
      margin-bottom: 20px;
    }
    .hero-site-h {
      width: 220px;
      height: 14px;
      background: var(--border-subtle);
      border-radius: 4px;
      margin-bottom: 10px;
    }
    .hero-site-p {
      width: 200px;
      height: 10px;
      background: var(--surface-1);
      border-radius: 4px;
      margin-bottom: 6px;
    }
    .hero-site-p--short { width: 160px; margin-bottom: 24px; }
    .hero-site-btns { display: flex; gap: 8px; }
    .hero-site-btn {
      width: 80px;
      height: 32px;
      background: var(--surface-1);
      border-radius: 6px;
    }
    .hero-site-btn--dark { background: var(--text-primary); }

    /* Widget mock */
    .hero-widget {
      background: var(--surface-2);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
      overflow: hidden;
      font-size: 11px;
    }
    .hero-widget-header {
      padding: 10px 12px;
      background: #F9FAFB;
      border-bottom: 1px solid var(--border-subtle);
      font-weight: var(--fw-semibold);
      color: var(--text-primary);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .hero-widget-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #22C55E;
      display: inline-block;
    }
    .hero-widget-messages {
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .hero-widget-msg {
      padding: 7px 10px;
      border-radius: 10px;
      line-height: 1.45;
    }
    .hero-widget-msg--bot {
      background: var(--text-primary);
      color: var(--surface-2);
      border-bottom-left-radius: 3px;
    }
    .hero-widget-msg--visitor {
      align-self: flex-end;
      background: var(--surface-1);
      color: var(--text-primary);
      border-bottom-right-radius: 3px;
    }
    .hero-widget-input {
      padding: 8px 10px;
      border-top: 1px solid var(--border-subtle);
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 10px;
      color: var(--text-tertiary);
    }
    .hero-widget-send {
      width: 24px;
      height: 24px;
      background: var(--text-primary);
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--surface-2);
      font-size: 10px;
    }

    /* Compat strip */
    .hero-compat {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 8px 20px;
      margin-top: 20px;
      font-size: 11px;
      color: var(--text-tertiary);
      font-weight: var(--fw-medium);
    }
    .hero-compat > span {
      display: inline-flex;
      align-items: center;
      gap: 20px;
    }
    .hero-compat > span + span::before {
      content: "";
      width: 3px;
      height: 3px;
      border-radius: 50%;
      background: var(--border-strong);
      margin-right: 0px;
      display: inline-block;
    }
```

- [ ] **Step 3: Delete old `.btn-primary` block if separate**

Search for any standalone `.btn-primary` CSS block that existed before the hero section (from the v2 era, around lines 64–90). If it exists as a separate block, delete it — the new `.btn-primary` is now inside the hero CSS above and is the single source of truth. Verify no duplicate `.btn-primary` rules remain.

- [ ] **Step 4: Delete old nav `.btn-nav-primary` shimmer overrides**

Search for the Task 2 v2 nav override:
```css
.btn-nav-primary .shimmer-spark,
.btn-nav-primary .shimmer-backdrop { display: none; }
```
Delete it — the global `.btn-primary .shimmer-spark, .btn-primary .shimmer-backdrop { display: none; }` already covers this.

Also search for `.btn-nav-primary::after { box-shadow: none; }` and delete it — no longer needed since `.btn-primary` no longer has a `::after` shimmer sweep.

- [ ] **Step 5: Remove `.shimmer-spark` and `.shimmer-backdrop` spans from CTA section markup**

The CTA section (around line 1340 region) has a `.btn-primary` link that still contains `<span class="shimmer-spark"></span><span class="shimmer-backdrop"></span>`. Remove these spans from the CTA button. Keep the `<a>` tag and "Join the Beta" text intact.

- [ ] **Step 6: Screenshot & verify hero**

```bash
node screenshot.mjs http://localhost:3000 v3-t2-hero
```

Expected: centered headline "Your website talks. Your calendar fills." in Inter semibold, subheadline, single dark pill CTA, browser window below showing site skeleton + widget with 3-message conversation, compat strip at bottom. No serif, no red, no gradient anywhere except the nav logo.

- [ ] **Step 7: Commit**

```bash
git add index.html
git commit -m "design(hero-v3): centered layout with browser window, Inter only, no effects"
```

---

## Task 3: Section styles sweep — apply neutral palette everywhere

**Files:**
- Modify: `index.html` — all section CSS rules inside `<style>` block

This task is a search-and-replace sweep. No markup changes (except removing one shimmer span already handled in Task 2). Go through every section's CSS and:
1. Replace `var(--font-display)` → remove (let `inherit` from body, which is Inter)
2. Replace `var(--brand-accent)` → `var(--text-tertiary)` for labels/numbers, `var(--text-primary)` for icons
3. Replace `var(--brand-accent-soft)` → `var(--border-subtle)`
4. Replace `var(--shadow-brand)` → `var(--shadow-lg)`
5. Replace `color-mix(in srgb, var(--brand-accent)...)` → `var(--border-strong)`
6. Update focus rings: `outline: 2px solid var(--brand-accent)` → `outline: 2px solid var(--text-primary)`

- [ ] **Step 1: Nav section CSS**

Find the `/* ══════════ NAV ══════════ */` block. Make these changes:

- `#nav.is-scrolled` background: change `color-mix(in srgb, var(--surface-0) 82%, transparent)` → `rgba(250, 250, 250, 0.8)`
- `.nav-links a:focus-visible` outline: `var(--brand-accent)` → `var(--text-primary)`
- `.btn-nav-primary:focus-visible` outline: `var(--brand-accent)` → `var(--text-primary)`
- `.btn-nav-login:focus-visible` outline (if present): same change

- [ ] **Step 2: Problem section CSS**

Find `/* ══════════ PROBLEM ══════════ */`. Changes:

- `.problem-header .section-label`: change `color: var(--brand-accent)` → `color: var(--text-tertiary)`
- `.problem-header h2`: remove `font-family: var(--font-display);` line
- `.problem-number`: change `color: var(--brand-accent)` → `color: var(--text-tertiary)`. Remove `font-family: var(--font-display);`
- `.problem-title`: remove `font-family: var(--font-display);`

- [ ] **Step 3: How It Works section CSS**

Find `/* ══════════ HOW IT WORKS ══════════ */`. Changes:

- `.hiw-header .section-label`: `color: var(--brand-accent)` → `color: var(--text-tertiary)`
- `.hiw-header h2`: remove `font-family: var(--font-display);`

- [ ] **Step 4: Features section CSS**

Find `/* ══════════ FEATURES ══════════ */`. Changes:

- `.feat-header .section-label`: `color: var(--brand-accent)` → `color: var(--text-tertiary)`
- `.feat-header h2`: remove `font-family: var(--font-display);`
- `.feat-card-title`: remove `font-family: var(--font-display);`
- `.feat-card-icon`: change `color: var(--brand-accent)` → `color: var(--text-primary)` (icons render in black)
- `.feat-card-hero`: remove `font-family: var(--font-display);`. Change `color: var(--brand-accent)` → `color: var(--text-tertiary)` (grey "24/7" instead of red)

- [ ] **Step 5: Trust section CSS**

Find `/* ══════════ TRUST ══════════ */`. Changes:

- `.trust-header .section-label`: `color: var(--brand-accent)` → `color: var(--text-tertiary)`
- `.trust-header h2`: remove `font-family: var(--font-display);`
- `.trust-mark`: change `background: var(--brand-accent)` → `background: var(--border-strong)`. Change `box-shadow: 0 0 0 4px var(--brand-accent-soft)` → `box-shadow: 0 0 0 3px var(--border-subtle)`
- `.trust-block-title`: remove `font-family: var(--font-display);`

- [ ] **Step 6: FAQ section CSS**

Find `/* ══════════ FAQ ══════════ */`. Changes:

- `.faq-header .section-label`: `color: var(--brand-accent)` → `color: var(--text-tertiary)`
- `.faq-header h2`: remove `font-family: var(--font-display);`
- `.faq-question`: remove `font-family: var(--font-display);`
- `.faq-question:focus-visible`: `var(--brand-accent)` → `var(--text-primary)`
- `.faq-item.is-open .faq-icon`: change `color: var(--brand-accent)` → `color: var(--text-secondary)` (stays grey when open, doesn't turn red)

- [ ] **Step 7: CTA section CSS**

Find `/* ══════════ CTA ══════════ */`. Changes:

- `.cta-card h2`: remove `font-family: var(--font-display);`

Verify `.cta-card::before` is already deleted (from quieting pass). If still present, delete it now.
Verify `.cta-card > * { position: relative; z-index: 1; }` is already deleted. If present, delete.

- [ ] **Step 8: Footer section CSS**

Find `/* ══════════ FOOTER ══════════ */`. No `font-display` or `brand-accent` references should remain here (Task 10 v2 already used `font-body`). Verify and move on.

- [ ] **Step 9: Full grep verification**

Run these searches to confirm zero remaining v2 references:

```bash
grep -n "font-display\|brand-accent\|brand-gradient\|shadow-brand\|PP Editorial\|fontshare" index.html
grep -n "font-display\|brand-accent\|brand-gradient\|shadow-brand" tokens.css
```

Both must return 0 hits. If any remain, fix them.

- [ ] **Step 10: Screenshot full page**

```bash
node screenshot.mjs http://localhost:3000 v3-t3-fullpage
```

Expected: entire page is now grey-scale neutral. No red labels, no serif text, no brand-tinted shadows. The only color on the page is the logo gradient SVG (nav, CTA, footer). Every section uses Inter, neutral greys, minimal shadows.

- [ ] **Step 11: Commit**

```bash
git add index.html
git commit -m "design(sections-v3): neutral palette sweep — grey labels, Inter everywhere, no brand colors"
```

---

## Task 4: Polish pass

**Files:**
- Modify: `index.html` (minor fixes)

- [ ] **Step 1: Verify focus rings are all `#111`**

```bash
grep -n "outline.*solid" index.html
```

Every focus-visible outline should use `var(--text-primary)` or `#111`. None should use `var(--brand-accent)`.

- [ ] **Step 2: Verify no orphan CSS classes**

Search for CSS rules targeting classes that no longer exist in markup:

```bash
grep -n "hero-proof-rail\|hero-chat\|hero-visual\|chat-header\|chat-messages\|chat-msg\|chat-input\|chat-status\|chat-window-dots\|dot-red\|dot-yellow\|dot-green\|shimmer-spark\|shimmer-backdrop\|hero-bg-orb" index.html
```

Delete any CSS rules (inside `<style>`) that target these removed elements. Do NOT delete the `.btn-primary .shimmer-spark, .shimmer-backdrop { display: none; }` rule — it's a safety net for any remaining shimmer spans in the CTA (which should have been removed in Task 2, but belt-and-suspenders).

Actually — verify the CTA `<a>` tag no longer contains shimmer spans. If clean, delete the `.btn-primary .shimmer-spark, .shimmer-backdrop` rule too.

- [ ] **Step 3: Verify surface alternation**

Read the page flow visually in the screenshot from Task 3. Expected surface pattern:
- Hero: `#FAFAFA` (surface-0)
- Problem: `#FAFAFA` (surface-0)
- HIW: `#F4F4F5` (surface-1) with hairline borders
- Features: `#FAFAFA` (surface-0)
- Trust: `#FAFAFA` (surface-0)
- FAQ: `#F4F4F5` (surface-1) with hairline borders
- CTA: `#FAFAFA` (surface-0)
- Footer: `#FAFAFA` (surface-0)

If HIW or FAQ are not on `surface-1`, check their `background` rules.

- [ ] **Step 4: Final screenshot**

```bash
node screenshot.mjs http://localhost:3000 v3-final
```

Compare mentally with the mood board C1 from brainstorming. The aesthetic should be: pure neutral, Inter semibold headlines, centered hero with browser window, grey labels, minimal shadows, logo gradient as sole color. Voiceflow energy.

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "design(polish-v3): cleanup orphan CSS, verify neutral consistency"
```

---

## Self-Review

**Spec coverage check:**
- ✅ Color palette: all hex values from spec implemented in tokens
- ✅ Typography: Inter only, all display sizes match spec table
- ✅ Shadows: 3 levels, all neutral
- ✅ Hero: centered, no badge, single CTA, browser window with 3-msg widget, compat strip
- ✅ Problem: grey numbers, grey label, no serif
- ✅ HIW: surface-1 background, grey labels
- ✅ Features: bento grid, grey 24/7, black icons, no brand color
- ✅ Trust: grey dots, grey label, no serif
- ✅ FAQ: grey label, grey icon on open, no serif questions
- ✅ CTA: no halo, no brand shadow, Inter heading
- ✅ Footer: Inter brand, grey labels
- ✅ Deletions: PP Editorial, brand-accent, brand-gradient, shadow-brand, proof rail, hero orb, CTA halo
- ✅ Additions: hero badge removed (per decision), browser window, new H1 copy, new subheadline, new widget conversation

/**
 * Croissant — Tailwind CSS Config
 *
 * When using Tailwind via CDN, paste the `theme.extend` block
 * into the inline <script> config instead:
 *
 *   <script>
 *     tailwind.config = { theme: { extend: { ... } } }
 *   </script>
 *
 * When using Tailwind as a build tool, use this file as-is.
 *
 * ── Font import (add to <head> before any stylesheet) ─────────────────────
 *   <link rel="preconnect" href="https://fonts.googleapis.com">
 *   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
 *   <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="stylesheet">
 *
 * SF Pro is Apple's system font — referenced via -apple-system / ui-sans-serif.
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./**/*.{html,js,ts,jsx,tsx}'],
  theme: {
    extend: {

      /* ── Colors ──────────────────────────────────────────────────────── */
      colors: {
        /* Backgrounds */
        'bg-primary':   '#FBFAF6',
        'bg-secondary': '#F7F4ED',
        'bg-tertiary':  '#FFFFFF',

        /* Borders */
        'border-base':  '#ECEAE4',

        /* Text */
        'text-primary':   '#171717',
        'text-secondary': '#525252',
        'text-inverse':   '#FFFFFF',

        /* Buttons */
        'btn-bg':       '#FBFAF6',
      },

      backgroundColor: {
        'primary':   '#FBFAF6',
        'secondary': '#F7F4ED',
        'tertiary':  '#FFFFFF',
        'button':    '#FBFAF6',
      },

      textColor: {
        'primary':   '#171717',
        'secondary': '#525252',
        'inverse':   '#FFFFFF',
      },

      borderColor: {
        DEFAULT: '#ECEAE4',
        'base':  '#ECEAE4',
      },

      /* ── Font Families ───────────────────────────────────────────────── */
      fontFamily: {
        /**
         * Heading — SF Pro (Apple system font) with cross-platform fallbacks.
         * Usage: font-heading  (Tailwind) or var(--font-heading) (CSS)
         */
        heading: [
          '"SF Pro Display"',
          '"SF Pro Text"',
          'ui-sans-serif',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'system-ui',
          'sans-serif',
        ],
        /**
         * Body — Inter (Google Fonts, opsz axis activates Display variant).
         * Usage: font-body  (Tailwind) or var(--font-body) (CSS)
         */
        body: [
          '"Inter"',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
      },

      /* ── Font Sizes (with built-in line-height & letter-spacing) ─────── */
      fontSize: {
        /* Headings */
        'h1': ['3.5rem',   { lineHeight: '4rem',     letterSpacing: '-0.0625rem', fontWeight: '600' }],
        'h2': ['2.5rem',   { lineHeight: '3rem',     letterSpacing: '-0.0625rem', fontWeight: '600' }],
        'h3': ['2rem',     { lineHeight: '2.5rem',   letterSpacing: '-0.0625rem', fontWeight: '600' }],
        'h4': ['1.5rem',   { lineHeight: '2rem',     letterSpacing: '-0.0625rem', fontWeight: '600' }],
        'h5': ['1.25rem',  { lineHeight: '1.625rem', letterSpacing: '0rem',       fontWeight: '600' }],

        /* Body */
        'body-lg': ['1.125rem', { lineHeight: '1.625rem', letterSpacing: '0rem', fontWeight: '400' }],
        'body-md': ['1rem',     { lineHeight: '1.5rem',   letterSpacing: '0rem', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.25rem',  letterSpacing: '0rem', fontWeight: '400' }],
        'body-xs': ['0.75rem',  { lineHeight: '1.625rem', letterSpacing: '0rem', fontWeight: '400' }],
      },

      /* ── Shimmer Button Animations ─────────────────────────────────── */
      animation: {
        "shimmer-slide":
          "shimmer-slide var(--speed) ease-in-out infinite alternate",
        "spin-around": "spin-around calc(var(--speed) * 2) infinite linear",
      },
      keyframes: {
        "spin-around": {
          "0%": {
            transform: "translateZ(0) rotate(0)",
          },
          "15%, 35%": {
            transform: "translateZ(0) rotate(90deg)",
          },
          "65%, 85%": {
            transform: "translateZ(0) rotate(270deg)",
          },
          "100%": {
            transform: "translateZ(0) rotate(360deg)",
          },
        },
        "shimmer-slide": {
          to: {
            transform: "translate(calc(100cqw - 100%), 0)",
          },
        },
      },

    },
  },
  plugins: [],
};

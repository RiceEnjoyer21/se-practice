# AGENTS.md — guide for future AI agents

## Scope

Static personal portfolio of Orynbassar Abylaikhan. Two pages only
(`index.html`, `privacy.html`). Plain HTML5 + CSS3 + vanilla JS. No React, no
Vite, no npm, no build step, no CSS framework, no external CDN, no Google
Fonts, no analytics, no cookies. It must run by opening `index.html` from disk
and on InfinityFree (Apache, static hosting).

## Commands

No build. To preview locally:

```
python -m http.server 8000
```

Validate markup with the W3C validator (https://validator.w3.org/) — target is
0 errors on both pages.

## Conventions

- Every visible text (navigation, buttons, headings, content, validation
  messages, `<title>`, meta description, alt texts) comes from `lang/*.js`
  through `data-i18n` / `data-i18n-attr` attributes. The HTML holds no visible
  text of its own except as a fallback. New texts go into ALL THREE language
  files (kk, ru, en) with the same key; English is the fallback for missing keys.
- `js/i18n.js` picks the language: `?lang=` URL param > localStorage key
  `"lang"` > browser language > `"en"`. It must not reload the page, must set
  `<html lang>`, `<title>`, meta description, update `?lang=` with
  `history.replaceState`, and keep working if localStorage throws.
- Links between the two pages keep the current language (via `?lang=`,
  handled by i18n.js).
- Styling is CSS only, pixel-art flavour: a pixel-art western town at night —
  deep indigo/navy sky, dusty purple mesas, warm sand ground, wood browns, with
  glowing amber (#ffb000-ish) and saloon-red neon accents plus a small cactus
  green. Crisp edges only: `shape-rendering="crispEdges"` on inline SVG, 4 px
  hard stepped borders, hard offset shadows, `image-rendering: pixelated`; no
  blur, no rounded corners, no gradients except the stepped sky. Every
  text/background pair >= 4.5:1, visible amber pixel focus outlines,
  skip-to-content link, `prefers-reduced-motion` respected (all animations
  stop).
- Decorative graphics are inline SVG drawn on a small grid (hero saloon scene,
  plank-heading icons, footer cactus), always `aria-hidden="true"
  focusable="false"`; `js/scene.js` only randomizes the neon flicker timing.
  All animation is CSS transform/opacity with `steps()` timing.
- Fonts: display text (headings, nav links, buttons, chips, labels, the saloon
  sign) uses `"Press Start 2P", monospace`, loaded with `@font-face` from
  `fonts/PressStart2P-Regular.ttf` (SIL OFL 1.1, `fonts/OFL.txt`),
  `font-display: swap`. Use it at 10-14 px for small UI text and 18-28 px for
  headings, line-height >= 1.6, letter-spacing 0. Paragraphs and long
  descriptions use `"Courier New", ui-monospace, monospace` at 16 px,
  line-height 1.6.
- Images: reference `img/photo.jpg` with a meaningful alt and
  `loading="lazy"`. Never use game names, logos or images.

## Privacy rules (must hold)

Never publish a phone number, e-mail address, student ID, grades, date of
birth or address. Do not invent awards, jobs, numbers or projects. Contact is
GitHub and LinkedIn links only. No forms that send data anywhere.

## Acceptance criteria

1. Opens from disk (file://) with no console errors; all three languages work.
2. W3C validator: 0 errors on both pages; exactly one h1 per page.
3. No horizontal scrolling from 320 px to 1920 px; nav collapses to a burger
   under 768 px (closes after a link is clicked).
4. Language switch: `aria-pressed` updates, texts swap in place without
   scrolling away, `<html lang>` / title / meta description update, choice
   persists (localStorage) and is reflected in the URL.
5. Project search: input shorter than 2 or longer than 30 chars shows a
   validation message in the current language and does not filter; matches
   filter by title/description/tags case-insensitively; empty result shows a
   message; Reset shows all; messages re-translate on language change.
6. All external links open in a new tab with `rel="noopener noreferrer"`.
7. Total page weight under 1 MB.

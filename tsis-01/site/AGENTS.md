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
- Header: max-width 1600 px. The nine nav links stay in one row only from
  1480 px; below 1480 px the nav collapses into the burger (Kazakh labels are
  long) — `aria-expanded`, `aria-controls`, closes after a link click.
- Links between the two pages keep the current language (via `?lang=`,
  handled by i18n.js).
- Styling is CSS only, pixel-art flavour: the inside of a western saloon at
  night. A large decorative inline SVG of the saloon interior (bar, shelves of
  bottles, mirror, oil lamps, ceiling fan, piano, poker table, mounted horns,
  blank WANTED poster, dart board, swinging doors with moonlight, sleeping dog,
  cat on the bar, pixel silhouette people, smoke, dust) sits in a
  `position: fixed` layer behind all content (`.saloon-backdrop`, z-index -1).
  Warm dark palette: dark wood browns, deep plum shadows, amber lamp light.
  Crisp edges only: `shape-rendering="crispEdges"` on inline SVG, 4 px hard
  stepped borders, hard offset shadows, `image-rendering: pixelated`; no blur,
  no rounded corners, no gradients except the plank-heading wood stripes.
  Every text/background pair >= 4.5:1 (body text `--paper` on dark wood; meta
  lines use `--paper-dim`, never red/brown on sand). All content sits on solid
  dark-wood panels (`.pixel-panel`), never directly on the scene.
- Decorative graphics are inline SVG drawn on a small grid (backdrop, hero
  sign, plank-heading icons, featured-work illustrations), always
  `aria-hidden="true" focusable="false"`; `js/scene.js` only randomizes the
  neon flicker timing and plays the muted featured video while it is on screen
  (never under reduced motion; the controls stay). All animation is CSS transform/opacity with `steps()`
  timing, and `prefers-reduced-motion: reduce` stops every animation.
- Fonts: display text (headings, nav links, buttons, chips, labels, the saloon
  sign) uses `"Press Start 2P", monospace`, loaded with `@font-face` from
  `fonts/PressStart2P-Regular.ttf` (SIL OFL 1.1, `fonts/OFL.txt`),
  `font-display: swap`. Use it at 10-14 px for small UI text and 18-28 px for
  headings, line-height >= 1.6, letter-spacing 0. Paragraphs and long
  descriptions use `"Courier New", ui-monospace, monospace` at 16 px,
  line-height 1.6.
- `js/i18n.js` picks the language: `?lang=` URL param > localStorage key
  `"lang"` > browser language > `"en"`. It must not reload the page, must set
  `<html lang>`, `<title>`, meta description, update `?lang=` with
  `history.replaceState`, and keep working if localStorage throws.
- No photo of the author (removed in the third design iteration). The only
  raster media are in Featured work: `media/hvac-td3-day.gif` (an `<img>` with a
  translated alt) and `media/md-ubiquitin.mp4` (`preload="none"`). Do not use
  `.webp`: InfinityFree answers 403 Forbidden for it.

## Privacy rules (must hold)

Never publish a phone number, e-mail address, student ID, grades, date of
birth or address. Do not invent awards, jobs, numbers or projects. Contact is
GitHub and LinkedIn links only. No forms that send data anywhere.

## Acceptance criteria

1. Opens from disk (file://) with no console errors; all three languages work.
2. W3C validator: 0 errors on both pages; exactly one h1 per page.
3. No horizontal scrolling from 320 px to 1920 px; nav collapses to a burger
   under 1480 px (closes after a link is clicked; Escape closes it and returns
   the focus to the button).
4. Language switch: `aria-pressed` updates, texts swap in place without
   scrolling away, `<html lang>` / title / meta description update, choice
   persists (localStorage) and is reflected in the URL.
5. Project search: input shorter than 2 or longer than 30 chars shows a
   validation message in the current language and does not filter; matches
   filter by title/description/tags case-insensitively; empty result shows a
   message; Reset shows all; messages re-translate on language change.
6. All external links open in a new tab with `rel="noopener noreferrer"`.
7. Total page weight under 1 MB.

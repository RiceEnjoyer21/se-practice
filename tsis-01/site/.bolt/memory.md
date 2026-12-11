# Project memory

## Product intent & audience

- Static personal portfolio for Orynbassar Abylaikhan (Information Systems student, KBTU Almaty, applied ML/NLP), plus a privacy statement page.
- Audience: recruiters, collaborators, hackathon peers; deployable on InfinityFree via plain static hosting.
- Two pages only: `index.html` (Home, About, Experience, Skills, Projects+search, Activities, Interests, Plans, Contact) and `privacy.html` (same header/footer, privacy statement).

## Brand personality & voice

- Western/cowboy mood fused with a pixel-art aesthetic; persona is technical but personal (interests, plans, activities included).
- Facts come strictly from the user's spec; no invented awards, jobs, numbers, or projects. No grades, scores, phone, email, Telegram, contact form, date of birth, or address anywhere.
- Résumé is text-only (no downloadable CV); contact is GitHub + LinkedIn links only (new tab).

## Visual design & UX direction

- Pixel-art look drawn entirely in CSS: pixel borders, box-shadows, stepped corners; warm desert palette (sand, rust, dark brown) with one accent colour. No game images/logos.
- WCAG 2.1 AA: ≥4.5:1 contrast, visible focus outlines, skip-to-content link, keyboard-usable controls, `prefers-reduced-motion` respected.
- Semantic HTML (header/nav/main/section/article/footer), one h1, UTF-8, viewport meta; no horizontal scroll 320–1920 px; burger nav under 768 px (aria-expanded/aria-controls).
- Total page weight < 1 MB; lazy-loaded `img/photo.jpg` (user must supply); optional pixel heading font in `fonts/` with monospace fallback.
- Sticky header with logo "AO", anchor nav, language switch (KZ | RU | EN buttons with aria-pressed).

## Decisions, constraints & rationale

- No npm, no build step, no bundler, no frameworks — plain HTML/CSS/JS so it runs by opening `index.html` and uploads to InfinityFree as-is (Vite starter files and `package.json` removed intentionally; `npm run build` failing is expected).
- All visible text (nav, buttons, headings, validation messages, `<title>`, meta description, alt texts) comes from lang files via `data-i18n`; HTML text is fallback only. 132 keys complete across kk/ru/en; Kazakh uses proper letters (ә ғ қ ң ө ұ ү һ і).
- Language resolution order: `?lang=` → localStorage `"lang"` → browser language → `"en"`; in-place re-render without reload, updates `<html lang>`, title, meta description, saves to localStorage, rewrites `?lang=` via `history.replaceState`. Missing keys fall back to English; if localStorage throws, degrade to `?lang=`. Cross-page links preserve language.
- Project search (js/search.js): client-side only, `preventDefault`; input 2–30 chars validated with localized messages in `aria-live` region; case-insensitive filter over title/description/tags; empty-state message; Reset restores all; messages re-translate on language switch.
- External repo links open new tab with `rel="noopener noreferrer"`. Footer year from JS. `.htaccess` redirects HTTP→HTTPS.
- Verification method (no build available): Node syntax checks on JS files, translation-key completeness and reference checks.
- Repo links in content: GitHub `RiceEnjoyer21` (portfolio owner), project repos per spec; LinkedIn as given.

## Open questions & assumptions

- `img/photo.jpg` still needs to be provided by the user (referenced, lazy-loaded, localized alt).
- `fonts/` is empty — optional "PixelHeading" font file pending; monospace fallback in use until then.
- Deployment to InfinityFree assumed but not yet confirmed done; HTTP→HTTPS redirect via `.htaccess` unverified on live host.
- Experience dates (AlphaCenter Jul–Aug 2026; KBTU Digital Twin Oct 2026–present) imply future/current-dated content — assumed intentional per spec.
# Orynbassar Abylaikhan — Portfolio

A two-page static portfolio website (pixel-art inspired, warm western palette) for
Orynbassar Abylaikhan, Information Systems student at KBTU (applied ML & NLP).

## What it is

- `index.html` — one page with sections: Home, About, Experience, Skills, Projects
  (with client-side search), Activities, Interests, Plans, Contact.
- `privacy.html` — privacy statement.
- Three fully equivalent languages: Kazakh (kk), Russian (ru), English (en).
- No frameworks, no build step, no external requests, no cookies, no analytics.

## File structure

```
index.html          main page
privacy.html        privacy statement
.htaccess           redirects HTTP to HTTPS (Apache / InfinityFree)
css/style.css       all styles
js/i18n.js          language switching (URL ?lang= > localStorage > browser > en)
js/menu.js          burger menu under 1480 px
js/search.js        client-side project search
lang/kk.js          Kazakh texts
lang/ru.js          Russian texts
lang/en.js          English texts (fallback)
img/                empty (no raster images are used anywhere)
fonts/              put the "Press Start 2P" webfont here (see Licences)
README.md           this file
AGENTS.md           scope and conventions for future AI agents
```

## How to run

Open `index.html` directly in a browser — everything works from disk.

Optional local server (Python):

```
python -m http.server 8000
# then open http://localhost:8000
```

## How to deploy to InfinityFree

1. Log in to the InfinityFree control panel and open the hosting account's file
   manager (or connect with FTP).
2. Upload every file and folder from this project into the `htdocs` folder,
   keeping the directory structure (`css/`, `js/`, `lang/`, `img/`, `fonts/`,
   `index.html`, `privacy.html`, `.htaccess`).
3. Make sure `.htaccess` was uploaded (hidden files are sometimes skipped by
   FTP tools) — it redirects HTTP visitors to HTTPS.
4. If you want the pixel headings, upload `fonts/PressStart2P-Regular.ttf`
   (SIL OFL 1.1) and `fonts/OFL.txt`; until then a monospace fallback is used.
5. Visit your domain over HTTPS and check both pages in all three languages.

## Licences and content notes

- Site code: use freely, it is a personal portfolio.
- The heading font "Press Start 2P" (`fonts/PressStart2P-Regular.ttf`, added by
  the site owner) is licensed under the SIL Open Font License 1.1; the full
  licence text ships as `fonts/OFL.txt`.
- All personal names, project descriptions, numbers and links describe real
  projects by Orynbassar Abylaikhan; do not reuse the texts without permission.
- No personal data (phone, e-mail, student ID, grades, date of birth, address)
  is published anywhere on the site, by design.

## Saloon backdrop and media

- The saloon interior behind both pages is an inline SVG generated from ASCII pixel maps by
  `tsis-01/design/gen_saloon.py` (run `python gen_saloon.py saloon.svg`, then paste the `<svg
  class="backdrop-svg">` element into `index.html` and `privacy.html`). Its animations are the
  `sl-*` rules in `css/style.css`; all of them stop under `prefers-reduced-motion`.
- `media/hvac-td3-day.gif` (372 KB, 640×360, 64 colours) is my own HVAC simulation animation,
  reduced from a 2.2 MB GIF (InfinityFree answers 403 Forbidden for `.webp` files, so WebP is not used). `media/md-ubiquitin.mp4` (2.5 MB) is my own molecular dynamics video; it uses
  `preload="none"`, so it is downloaded only when the visitor presses Play.

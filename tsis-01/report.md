# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Orynbassar Abylaikhan
**Group:** CSCI-2208 (course code; no separate group code in the timetable)
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Bolt.new, free plan (free tokens only, no subscription bought) |
| Assistant (tool) | Bolt.new built-in assistant |
| Exact model (with its version, or `not displayed`) | not displayed (Bolt.new shows only the agent mode "Bolt Agent Standard", not the underlying model) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Static HTML5 + CSS3 + vanilla JavaScript, no CSS framework, no build step |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (kk), Russian (ru), English (en) |
| Hosting (InfinityFree, the subdomain) | InfinityFree, free subdomain `abylaikhan-portfolio.site.je`, free SSL certificate issued |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | First of all, potential employers (recruiters and team leads), and the teacher who grades the project. Sometimes classmates or freelance clients may open it. |
| User goals | A recruiter wants to understand within a minute what I can do, look at my code on GitHub and find my contacts. The teacher needs to see that the site meets the assignment: served over HTTPS, three languages, a clean structure and design. |
| Scope | A one-page portfolio site (one page with sections) plus a separate Privacy Statement page: Home, About (with education), Experience & Research (the résumé as text, no CV file), Skills, Projects (cards with links to code and a search form), Activities, Interests, Plans and Contact. Every page has a language switch: Kazakh, Russian, English. |
| Constraints | Everything is free: InfinityFree hosting, the free SSL certificate and the free Bolt.new token limit for generation. The site is static only (HTML/CSS/JS, no server-side logic), supports three languages, and must be submitted by the course deadline. |
| Risks | The InfinityFree SSL certificate may fail to issue or take long to validate; Bolt.new tokens may run out before the site is finished. The Kazakh translation may contain errors or unnatural wording, and the site may load slowly or be temporarily unavailable because of free-hosting limits. |
| Exclusions | I deliberately do not build login or registration, a blog, a database, an admin panel or forms that store data on a server. Contact goes through links (LinkedIn and GitHub); no e-mail address, phone or Telegram is published. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | Navigation. The site shall display a navigation menu at the top of the page with links to the sections Home, About, Experience, Skills, Projects, Activities, Interests, Plans and Contact. |
| FR-02 | Home. The site shall show a home (hero) section with my name, my role ("Information Systems student · Applied ML & NLP"), a short intro and a button that leads to the Projects section. |
| FR-03 | About. The site shall show an About section with a photo or pixel-art avatar, a short bio and my education: KBTU (B.Sc. Information Systems, 4th year), academic mobility at Brno University of Technology, KGU Lyceum No. 71, and completed subjects listed without grades. |
| FR-04 | Skills. The site shall show a Skills section that lists technologies grouped by category: ML & NLP, Scientific Computing, Programming & Tools, and spoken Languages. |
| FR-05 | Projects. The site shall show a Projects section that lists each project with a title, a short description, the technologies used and a link to its repository. |
| FR-06 | Experience & Research. The site shall show my résumé as text on the page (no downloadable CV file): the AlphaCenter ML internship and the KBTU Digital Twin research project, each with dates, role and a short description. |
| FR-07 | Language switch. The site shall let the user switch the interface language between Kazakh, Russian and English from any page, keep the visitor at the same place on the page, and keep the selected language across pages and reloads. |
| FR-08 | Contacts. The site shall show a Contact section with clickable links to my GitHub and LinkedIn profiles, opening in a new tab. |
| FR-09 | Footer. The site shall display a footer on every page with the copyright year, contact links and a link to the Privacy Statement. |
| FR-10 | Privacy statement. The site shall provide a Privacy Statement page explaining that the site has no login, does not store personal data and uses no tracking cookies. |
| FR-11 | Achievements & activities. The site shall show an Activities section listing my participation in Decentrathon 6.0 and HackAlem AI (with project links) and my volunteering at Eurasian Fashion Week. |
| FR-12 | Interests & hobbies. The site shall show an Interests section: drawing, manga and anime, video games and their lore, and the western / cowboy theme. |
| FR-13 | Future plans. The site shall show a Plans section: growing as an ML/NLP engineer by studying research papers and how the concepts work under the hood, publishing my research paper by the end of the 4th year, and applying for a master's degree in Europe, with a longer-term goal of working in the USA. |
| FR-14 | Project search form. The Projects section shall have a search form that filters the project cards by a technology or keyword; it shall reject input shorter than 2 or longer than 30 characters with a validation message in the current language, show a "no projects found" message when nothing matches, and send no data anywhere. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Performance | The home page loads in under 3 s on a 4G connection, and the total page weight is under 1 MB. |
| NFR-02 | Responsiveness | The layout displays correctly without horizontal scrolling at screen widths from 320 px to 1920 px, and it is tested on at least 3 breakpoints (mobile, tablet, desktop). |
| NFR-03 | Usability | A first-time visitor can reach any project's repository link in 3 clicks or fewer from the home page, and switching language takes 1 click. |
| NFR-04 | Accessibility | The site scores at least 90 in Lighthouse Accessibility; text contrast is at least 4.5:1 (WCAG 2.1 AA), and all images have alt text. |
| NFR-05 | Security | 100% of pages are served over HTTPS with a valid SSL certificate, and HTTP requests redirect to HTTPS. |
| NFR-06 | Privacy | The site collects 0 personal data from visitors and sets 0 tracking or third-party cookies; all fonts and images are served from the site itself (0 third-party requests); the Privacy Statement is reachable from every page in 1 click. |
| NFR-07 | Maintainability | All translatable text is stored in 3 language files (kk, ru, en), one per language, so adding a project or editing text means changing at most 1 file per language, which takes under 10 minutes. The code passes the W3C HTML validator with 0 errors. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a recruiter I want to open a project's GitHub link so that I can check the code myself. (FR-05) |
| US-02 | As a Kazakh-speaking visitor I want to switch the site to Kazakh so that I can read it in my native language. (FR-07) |
| US-03 | As a recruiter I want to see the skills grouped by category so that I can quickly tell whether they match the vacancy. (FR-04) |
| US-04 | As an employer I want to read the author's experience and research on the page, without downloading a file, so that I can judge it quickly. (FR-06) |
| US-05 | As a recruiter I want to contact the author directly so that I can invite them to an interview. (FR-08) |
| US-06 | As a visitor on a phone I want the navigation to work on a small screen so that I can browse the site comfortably. (FR-01, NFR-02) |
| US-07 | As a teacher I want to find the privacy statement so that I can verify the site meets the privacy requirement. (FR-09, FR-10) |
| US-08 | As a team lead I want to search the projects by a technology so that I can see at once whether the author has used the stack my team uses. (FR-14) |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | I am on the Projects section | I click "Code" on a project | its GitHub repository opens in a new tab |
| AC-02 | US-02 | I am on any page in English | I select "KZ" in the language switcher | all interface text and content on the page appear in Kazakh, and I stay at the same place on the page |
| AC-03 | US-02 | I have selected Kazakh | I open the Privacy Statement page or reload the page | that page also opens in Kazakh |
| AC-04 | US-03 | I am on the home page | I click "Skills" in the navigation menu | the Skills section shows technologies grouped under ML & NLP, Scientific Computing, Programming & Tools and Languages |
| AC-05 | US-04 | I am on the home page | I click "Experience" in the navigation menu | the Experience section shows the AlphaCenter internship and the Digital Twin research with dates, and no phone number or personal e-mail appears anywhere on the page |
| AC-06 | US-05 | I am on the Contact section | I click the LinkedIn link | my LinkedIn profile opens in a new tab |
| AC-07 | US-06 | I open the site on a 360 px wide screen | I tap the menu icon | the navigation menu opens with all section links and there is no horizontal scrolling |
| AC-08 | US-07 | I am on any page | I click "Privacy" in the footer | the Privacy Statement page opens and says that no personal data or tracking cookies are collected |
| AC-09 | US-08 | I am on the Projects section | I type "PyTorch" in the search form and submit it, and then submit "a" | only the projects that use PyTorch stay visible; for "a" a validation message in the current language asks for at least 2 characters and the cards are not filtered |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| B-01 Page layout + navigation menu | FR-01, US-06 | must | 1 | to do |
| B-02 Home section (name, role, intro, CTA) | FR-02 | must | 1 | to do |
| B-03 Projects section with "Code" links | FR-05, US-01 | must | 1 | to do |
| B-04 Language switch KZ / RU / EN (+ saving the choice) | FR-07, US-02 | must | 1 | to do |
| B-05 Contact section with GitHub and LinkedIn links | FR-08, US-05 | must | 1 | to do |
| B-06 Footer + Privacy Statement page | FR-09, FR-10, US-07 | must | 1 | to do |
| B-07 Deploy to InfinityFree + SSL / HTTPS redirect | NFR-05 | must | 1 | to do |
| B-08 Skills section grouped by category | FR-04, US-03 | should | 1 | to do |
| B-09 About section (avatar, bio, education) | FR-03 | should | 1 | to do |
| B-10 Experience & Research section (résumé as text, no CV file) | FR-06, US-04 | should | 1 | to do |
| B-11 Activities, Interests and Plans sections | FR-11, FR-12, FR-13 | should | 2 | to do |
| B-12 Responsive mobile menu (burger) | NFR-02, US-06 | should | 2 | to do |
| B-13 Accessibility & performance pass (alt text, contrast, image compression, Lighthouse ≥ 90) | NFR-01, NFR-04 | should | 2 | to do |
| B-14 Kazakh translation review by a native speaker (myself) | US-02 | should | 2 | to do |
| B-15 Dark / light theme toggle | — | could | 2 | to do |
| B-16 Pixel-art animations | — | could | 2 | to do |
| B-17 Project search form with validation messages | FR-14, US-08 | should | 2 | to do |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | e19a45c | none | First baseline: setup (§1), baseline, 14 FR, 7 NFR, 8 user stories, 9 acceptance criteria, backlog in 2 iterations (§2); content inventory, personal details, five risks, contact method (§3) |
| CP2 Design | 2026-12-11 | (hash recorded at CP3) | none | Design (§4): sitemap, desktop and mobile wireframes (PlantUML salt), a sequence diagram of the language switch and a component diagram, the architecture, four design decisions with trade-offs, reuse policy for the font; §1 hosting subdomain, CP1 hash and the photo permission filled in |
| CP3 Prototype | 2026-12-11 | (hash recorded at CP4) | none | First AI output committed unchanged (ea7486d); a second Bolt.new prompt redesigned it into a pixel-art western night theme; I added the Press Start 2P font with its licence and a compressed photo without EXIF; fixed two layout defects seen in screenshots (the hero text panel covered the saloon sign; the nav wrapped onto two rows, so the burger menu now starts below 1480 px); clean-up of Vite leftovers (§5.2); §5 filled |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home (hero): name, role, intro, CTA button | yes | yes | yes | My own text; owner: me | Own work |
| About: bio, education (KBTU, Brno University of Technology, KGU Lyceum No. 71), completed subjects | yes | yes | yes | My own text, based on my CV; owner: me | Own work |
| Experience & Research: AlphaCenter internship, KBTU Digital Twin project | yes | yes | yes | My own text, based on my CV; owner: me | Own work; internship was a task project, not under NDA |
| Skills (ML & NLP, Scientific Computing, Programming & Tools, Languages) | yes | yes | yes | My own text; owner: me | Own work |
| Projects: Qazaq Loc QA, Enbek Screen, RU–EN translator, HVAC deep RL | yes | yes | yes | My own descriptions; owner: me | Own work; team projects named as "team of 3", teammates not named |
| Activities: Decentrathon 6.0, HackAlem AI, Eurasian Fashion Week volunteer | yes | yes | yes | My own text; event names belong to their organisers | Own text; facts are my own participation |
| Interests & Plans sections | yes | yes | yes | My own text; owner: me | Own work |
| Contact section (GitHub, LinkedIn links) | yes | yes | yes | My own profiles | Own accounts |
| Privacy Statement page | yes | yes | yes | My own text; owner: me | Own work |
| Photo of me on Charles Bridge, Prague | n/a | n/a | n/a | My own photo, taken by a friend during my academic mobility | Used at CP3, removed in the third design iteration (see §3.2); not on the released site |
| Saloon interior backdrop (pixel-art SVG, animated with CSS) on both pages | n/a | n/a | n/a | Drawn as ASCII pixel maps and generated into SVG with a script by Claude Code (Opus 5.5) at my request; no reference image copied; owner: me | Own work (AI-assisted); no third-party art |
| HVAC animation `media/hvac-td3-day.webp` (Featured work) | yes (alt) | yes (alt) | yes (alt) | My own output from my AlphaCenter HVAC project (`building_td3_day.gif`), converted to WebP 640×360 | Own work; task project, not under NDA |
| MD video `media/md-ubiquitin.mp4` (Featured work) | yes (label) | yes (label) | yes (label) | My own molecular dynamics visualisation | Own work |
| Pixel font | n/a | n/a | n/a | TODO: chosen at CP2 (must support Kazakh letters) | TODO: licence (e.g. SIL OFL 1.1), self-hosted |
| External links: github.com/RiceEnjoyer21 (2 repos), github.com/BAITC-Hacks (2 hackathon repos), github.com/zhaqsylyqq/resume_analyzer | n/a | n/a | n/a | GitHub repositories; owners: me, the hackathon organisation, my teammate | Public repositories, linked not copied; the teammate's repo is a team project I worked on |
| External link: linkedin.com/in/old-rice-73820a343 | n/a | n/a | n/a | My LinkedIn profile | Own account |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name | public | A portfolio for employers needs a real name |
| University, major, year, academic mobility (KBTU, Information Systems, Brno University of Technology) | public | Core of the portfolio; no identifiers attached |
| Previous school (KGU Lyceum No. 71) | public | Required content; a school name identifies no one by itself |
| GitHub and LinkedIn profiles | public | Professional contact channels I control and can close |
| Completed subjects | public | Listed by name only, without any grade |
| Photo of myself | omitted | Published at CP3 (compressed, EXIF stripped), then removed: at 220 px it looked low quality, and the site does not need a face; a pixel avatar may replace it later |
| Phone number | omitted | Forbidden by the brief; not needed when LinkedIn and GitHub exist |
| Personal e-mail and university e-mail | omitted | Spam and phishing risk; LinkedIn is enough for contact |
| Telegram | omitted | Could expose my phone number; not a professional channel |
| Student ID | omitted | A private identifier; forbidden by the brief (also kept out of the subdomain) |
| Grades, GPA, exam scores (including the OOP score) | omitted | Grades are forbidden by the brief |
| Date of birth and home address | omitted | Not needed for the site's goals; identity-theft and safety risk |
| CV as a PDF file | omitted | The file contains my phone number and personal e-mail; the résumé is shown as text instead |
| Research paper repository and unpublished results | omitted | Not allowed to be shown before publication |
| Teammates' names | omitted | No permission asked; projects say "team of 3" |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Copying my CV as-is would publish my phone number and personal e-mail; the AI could add a city, birth date or grades "to make it complete" | Every personal detail is classified in §3.2; the CV is not published as a file; phone, e-mails, grades, student ID are omitted; before launch I search the site files for digits and "@" (W3 check of the checker) |
| Copyright | The cowboy / pixel-art theme could tempt me to use art, logos or fonts from Red Dead Redemption or other games; the AI could pull images from the web | No game assets; the avatar and pixel graphics are my own; the font is open-licensed and listed in §4.5; every reused part has a licence in §4.5 |
| False claims | The AI may invent a job title ("Junior Web Developer"), an award, or inflate numbers; the HackAlem AI Guinness World Record belongs to the event, not to me | Role written as "Information Systems student · Applied ML & NLP"; only facts from my own CV; the record is stated as the event's record; every number I keep is one I can explain at the defence |
| Bias in generated text | Generated Kazakh may be unnatural or machine-like; generated bios tend to be inflated, generic and English-centred | I write and review all three languages myself (Kazakh native, Russian fluent, English B2); generic AI phrases are replaced with concrete facts |
| Account security | Losing the InfinityFree, Bolt.new, GitHub or LinkedIn account would let someone deface the site or impersonate me; credentials could be committed by mistake | Unique passwords and 2FA where available; no credentials in the repository or in prompts; the site has no login, so there is nothing to steal on it |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

Contact goes through two links: my LinkedIn profile (linkedin.com/in/old-rice-73820a343) and my GitHub
profile (github.com/RiceEnjoyer21). Both are professional accounts that I control; a recruiter can
message me on LinkedIn without seeing my phone number or e-mail address, so no address is exposed to
spam bots. There is no contact form, so the site collects and stores no visitor data and needs no
server-side code or database.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
https://abylaikhan-portfolio.site.je/                      every page: header (logo, nav, language switch KZ | RU | EN)
│                                                     footer (©, GitHub, LinkedIn, Privacy)
├── index.html                            one page, sections reached by anchors
│   ├── #home         Home (hero): name, role, intro, "See projects" button     FR-02
│   ├── #about        About: photo, bio, education, completed subjects          FR-03
│   ├── #experience   Experience & Research: AlphaCenter, Digital Twin          FR-06
│   ├── #skills       Skills: ML & NLP, Scientific Computing, Tools, Languages  FR-04
│   ├── #projects     Projects: search form + 4 project cards with "Code"       FR-05, FR-14
│   ├── #activities   Activities: Decentrathon 6.0, HackAlem AI, EFW volunteer  FR-11
│   ├── #interests    Interests & hobbies                                       FR-12
│   ├── #plans        Future plans                                              FR-13
│   └── #contact      Contact: GitHub, LinkedIn                                 FR-08
└── privacy.html                          Privacy Statement                     FR-10
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `design/wireframe-desktop.puml` (PlantUML salt) |
| Mobile | `design/wireframe-mobile.puml` (PlantUML salt) |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence: the language switch (first visit, switch on the same page, next page / reload) | `design/sequence-language-switch.puml` |
| Structure | component: pages, presentation, content files, scripts, host, localStorage | `design/component-diagram.puml` |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Static site, no build step: `index.html` (one page with nine sections) and `privacy.html` hold structure only; `css/style.css` holds presentation; `lang/kk.js`, `lang/ru.js`, `lang/en.js` hold every text; `js/i18n.js` (language), `js/menu.js` (burger menu), `js/search.js` (project search); `img/`, `fonts/`; `.htaccess` redirects HTTP to HTTPS. |
| Navigation | A sticky header with anchor links to the nine sections (`#home` … `#contact`); below 768 px it collapses into a burger button (`aria-expanded`). The footer on both pages links to `privacy.html`; `privacy.html` links back to `index.html`. |
| Language switching | Every translatable element has a `data-i18n="key"` attribute. `i18n.js` picks the language from `?lang=` in the URL, then `localStorage`, then the browser language, then `en`; it replaces the texts in place (no reload, so the visitor stays in the same section), sets `<html lang>`, `<title>` and the meta description, saves the choice in `localStorage` and writes `?lang=` into the URL. A missing key falls back to English. See `design/sequence-language-switch.puml`. |
| Storage | No database and no server-side code. The only stored value is the chosen language (`lang`) in the visitor's own `localStorage`; nothing is sent to a server. Source files are kept in Git (GitHub, branch `tsis-01`). |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | One page with sections (`index.html`) plus a separate `privacy.html` | Several pages: `about.html`, `skills.html`, `projects.html`, … | Gained: a recruiter sees everything by scrolling, without page loads, which meets NFR-03 (≤ 3 clicks to a repository); a simpler structure with fewer files, so fewer Bolt.new tokens, easier maintenance and upload to InfinityFree; the language choice has to be kept for two pages, not six; the legal text stays out of the portfolio but is one footer click away (FR-10). Lost: the first load is heavier because every section and image loads at once, so for NFR-01 (< 1 MB) images must be compressed and use `loading="lazy"`; sections have no URLs of their own, only anchors, which is worse for SEO and for links like "here is my projects page", and every section shares one tab title; with many projects the page would get overloaded and need separate project pages; `privacy.html` repeats the header, footer and language switch, so changes to them are made in two places. |
| 2 | Texts of the three languages in `lang/kk.js`, `lang/ru.js`, `lang/en.js`, loaded with plain `<script>` tags; the pages hold only `data-i18n` keys | (a) three copies of every page (`index-kk.html`, …); (b) `lang/*.json` loaded with `fetch` | Gained: one place per language for every text (NFR-07), no repeated markup, and it works even when the file is opened from disk, where `fetch` on `file://` fails. Lost: the dictionaries are JavaScript, not pure data, so a syntax error in one file (a missing comma) breaks that language; all three dictionaries load even though one is used. |
| 3 | The language is switched in place by JavaScript and remembered in `localStorage` and in `?lang=` | Separate URLs per language (`/kk/`, `/ru/`, `/en/`) | Gained: the visitor stays in the same section when switching (AC-02), and the choice survives a reload and the move to `privacy.html` (AC-03). Lost: search engines index mainly the default (English) text, and without JavaScript the page stays in English. |
| 4 | Own CSS, no CSS framework | Tailwind CSS or Bootstrap | Gained: the pixel style is drawn by hand anyway, so a framework would add weight (NFR-01) and a generic default look; every rule in `style.css` is one I can explain. Lost: responsive grid, burger menu and focus styles have to be written and tested by me. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| Press Start 2P font, © 2012 The Press Start 2P Project Authors (CodeMan38), file `fonts/PressStart2P-Regular.ttf` from the google/fonts repository | Headings, navigation, buttons, chips, labels and the saloon sign on both pages; paragraphs use the system monospace stack ("Courier New") for readability | SIL Open Font License 1.1, licence text in `site/fonts/OFL.txt`. Chosen at CP3 after checking the glyph tables of 7 open pixel fonts: only Press Start 2P contains all Kazakh letters ә ғ қ ң ө ұ ү һ і (Pixelify Sans and DotGothic16 lack them; Silkscreen, VT323, Jersey 10, Micro 5 lack Cyrillic) |
| No template, no CSS framework, no icon set, no JavaScript library | — | — |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** ea7486d

The zip exported from Bolt.new unpacked into `site/project/`; the files were moved one level up into
`site/` so that `site/index.html` is the entry page. No file content was changed before this commit.

The exact initial prompt:

```text
Build my personal portfolio website. Follow these requirements exactly; do not add features or facts that are not listed here.

STACK AND CONSTRAINTS
- Plain static site: HTML5 + CSS3 + vanilla JavaScript. NO React, NO Vite, NO npm, NO build step, NO CSS framework, NO external CDN, NO Google Fonts, NO analytics, NO cookies. It must run by opening index.html from disk and on InfinityFree (Apache, static hosting).
- Two pages only: index.html (one page with sections) and privacy.html.
- File structure:
  index.html, privacy.html, .htaccess (redirect HTTP to HTTPS),
  css/style.css,
  js/i18n.js (language switch), js/menu.js (burger menu), js/search.js (project search),
  lang/kk.js, lang/ru.js, lang/en.js (each sets window.I18N.<code> = { key: "text", ... }),
  img/photo.jpg (I will add the file myself; reference it with a meaningful alt and loading="lazy"),
  fonts/ (empty for now; headings use font-family: "PixelHeading", monospace; body uses the system font stack),
  README.md (what it is, how to run, how to deploy to InfinityFree, licences),
  AGENTS.md (scope, commands, conventions, acceptance criteria for future AI agents).
- Every text on both pages (navigation, buttons, headings, content, validation messages, <title>, meta description, alt texts) comes from the lang files through data-i18n attributes. The HTML holds no visible text of its own except as a fallback.
- <meta charset="UTF-8">, a viewport meta tag, semantic HTML (header, nav, main, section, article, footer), one h1, valid markup (W3C validator, 0 errors).

LANGUAGES (FR-07)
- Kazakh (kk), Russian (ru), English (en), complete and equivalent. Kazakh must use proper Kazakh letters (ә ғ қ ң ө ұ ү һ і).
- A language switch KZ | RU | EN in the header of both pages (buttons with aria-pressed).
- js/i18n.js: choose the language from ?lang= in the URL, then localStorage key "lang", then the browser language, then "en". Replace the texts in place without reloading (the visitor stays in the same section), set <html lang>, <title> and the meta description, save to localStorage, and update ?lang= with history.replaceState. A missing key falls back to English. If localStorage throws, keep working with ?lang=.
- Links between index.html and privacy.html keep the current language.

SECTIONS OF index.html (in this order, each with an id)
- Header (FR-01): logo "AO", sticky nav with anchor links to all sections below, the language switch. Under 768 px the nav collapses into a burger button (aria-expanded, aria-controls, closes after a link is clicked); no horizontal scrolling from 320 px to 1920 px (NFR-02).
- #home (FR-02): name "Orynbassar Abylaikhan", role "Information Systems student · Applied ML & NLP", a two-line intro about applied machine learning (LLMs, NLP, reinforcement learning) and molecular dynamics simulation, a button "See projects" that scrolls to #projects.
- #about (FR-03): img/photo.jpg, a short bio (3-4 lines, based only on the facts in this prompt), education:
  * Kazakh-British Technical University (KBTU), Almaty: B.Sc. in Information Systems, School of Information Technologies (SITE), 4th year, expected graduation 2027.
  * Brno University of Technology (Czech Republic): academic mobility semester during my 3rd year.
  * KGU Lyceum No. 71: previous school.
  * Coursework: Object-Oriented Programming, Computer Vision, Deep Learning, Cloud Computing for Big Data. NO grades or scores anywhere.
- #experience (FR-06), the résumé as text, no downloadable CV:
  * AlphaCenter (R&D Solutions), Machine Learning Intern, Jul-Aug 2026: deep reinforcement learning control of heating and cooling setpoints for a 5-zone office simulated in EnergyPlus (Sinergym) with SAC, PPO and TD3 (Stable-Baselines3); showed that reward design matters more than the algorithm; residual agents that correct a rule-based controller cut energy 21-24% vs. the baseline over a test year. Link: https://github.com/RiceEnjoyer21/hvac-drl-function-design
  * KBTU Digital Twin Research Project, Student Researcher, Oct 2026-present: molecular dynamics stress tests of the protein angiogenin H13A with GROMACS; built "mdsim", a Python pipeline that prepares the protein, runs simulations and applies one identical analysis to every run; ran 18 simulations that each change one condition (temperature, pressure, salts, pH, urea, ethanol). No link (unpublished).
- #skills (FR-04), four groups shown as chips:
  * ML & NLP: PyTorch, Hugging Face Transformers, scikit-learn, Stable-Baselines3, OpenAI API, LaBSE
  * Scientific Computing: GROMACS, MDTraj, ChimeraX, NumPy, Pandas, Matplotlib
  * Programming & Tools: Python, C++, SQL, Git, FastAPI, PostgreSQL
  * Languages: Kazakh (native), Russian (fluent), English (B2)
- #projects (FR-05, FR-14): a search form, then 4 cards (title, 1-2 line description, technology tags, a "Code" link that opens the repository in a new tab with rel="noopener noreferrer"):
  1. Qazaq Loc QA: LLM Localization Checker (Decentrathon 6.0, team of 3, Oct 2026): the LLM layer of a CLI that flags 11 error types in a Flutter game's Kazakh localization; three passes (propose, verify, defend); recall raised from 75% to 89%. Tags: Python, OpenAI API, LLM. https://github.com/BAITC-Hacks/hack-e57d5523-low-prior-it
  2. Enbek Screen: LLM Resume Screening RU/KK (team of 3, Sep-Nov 2026): an LLM extracts a structured candidate profile and scores the anonymized profile against each vacancy with a weighted rubric; demographics removed before scoring; prompt-injection protection. Tags: Python, OpenAI API, LLM, NLP. https://github.com/zhaqsylyqq/resume_analyzer
  3. Russian-English Neural Machine Translator (personal, 2026): Seq2Seq from scratch in PyTorch with a bidirectional LSTM encoder, Bahdanau attention and beam search; BLEU 44.4 on 53K held-out Tatoeba pairs. Tags: PyTorch, NLP, Seq2Seq. https://github.com/RiceEnjoyer21/ru-en-translator-seq2seq
  4. HVAC control with deep RL (AlphaCenter internship, 2026): SAC, PPO and TD3 agents with a custom reward for a 5-zone office in EnergyPlus. Tags: Python, Stable-Baselines3, Reinforcement Learning. https://github.com/RiceEnjoyer21/hvac-drl-function-design
  Search form (js/search.js): a labelled text input and "Search" / "Reset" buttons inside a <form>. On submit (preventDefault, nothing is sent anywhere): trim the input; if it is shorter than 2 or longer than 30 characters, show a validation message in the current language in an aria-live region and do not filter; otherwise show only the cards whose title, description or tags contain the text (case-insensitive); if none match, show a "no projects found" message in the current language. "Reset" shows all cards. Messages must re-translate when the language changes.
- #activities (FR-11):
  * Decentrathon 6.0 hackathon: participant (team project Qazaq Loc QA).
  * HackAlem AI hackathon: participant. The event set the Guinness World Records title for "Most Participants in an Agentic AI Hackathon" (this is the event's record, say it that way). Link: https://github.com/BAITC-Hacks/hack-9c72e88a-low-prior-it
  * Eurasian Fashion Week: volunteer.
- #interests (FR-12): drawing, manga and anime, video games and their lore, and the western / cowboy theme. Do not use any game names, logos or images.
- #plans (FR-13): grow as an ML/NLP engineer by reading research papers and understanding how the concepts work under the hood; publish my research paper by the end of my 4th year; apply for a master's degree in Europe; a longer-term goal of working in the USA.
- #contact (FR-08): two links only, opening in a new tab: GitHub https://github.com/RiceEnjoyer21 and LinkedIn https://www.linkedin.com/in/old-rice-73820a343/ . NO e-mail, NO phone, NO Telegram, NO contact form.
- Footer on both pages (FR-09): "© 2026 Orynbassar Abylaikhan" (year from JavaScript), GitHub, LinkedIn, and a "Privacy" link to privacy.html.

privacy.html (FR-10): same header (logo links back to index.html, language switch) and footer; a privacy statement in all three languages: the site has no login, no forms that send data, no database, no cookies, no analytics or tracking, no third-party requests; the only stored value is the chosen language in the visitor's own browser (localStorage), which they can clear; contact via GitHub or LinkedIn.

DESIGN
- Pixel-art inspired look with a subtle western / cowboy mood (warm desert palette: sand, rust, dark brown, with one accent colour), drawn only with CSS (pixel borders, box-shadows, stepped corners); no images from games.
- Text contrast at least 4.5:1 (WCAG 2.1 AA), visible focus outlines, a "skip to content" link, buttons and links usable by keyboard, prefers-reduced-motion respected for any animation (NFR-04).
- Total page weight under 1 MB (NFR-01).

PRIVACY (must hold)
- Never publish a phone number, an e-mail address, a student ID, grades, a date of birth or an address. Do not invent awards, jobs, numbers or projects that are not in this prompt.

Output all files completely.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Third iteration: the export again brought `.bolt/`, `.gitignore`, `package-lock.json`, `public/`, `.gitkeep` files (removed again), `img/photo.jpg` was no longer referenced (removed), and the CSS of the two replaced SVG illustrations (`.featured-svg`, `.setpoint`, `.win-lit`, `.thermo-mercury`, `.aa`) and of the old backdrop was deleted with them. First iteration: listed every file of the export and opened each config file. Removed the leftovers of the Bolt.new Vite starter: `.gitignore` (Vite template), the empty `public/` folder, `.bolt/` (platform metadata, `"template": "vite"`), the empty `.gitkeep` files. In `index.html` removed `focusable="false"` from a `<div>` (an SVG-only attribute, invalid on a div). |
| Placeholder text | `grep -rniE "lorem|ipsum|john doe|jane|example\.com|todo|your name"` over `site/` (html, js, md): none found. |
| Fabricated claims | Read every text in `lang/en.js` against my CV and the prompt; checked every number (5-zone, 21–24%, 18 simulations, 11 error types, 75% → 89%, BLEU 44.4, 53K pairs): all come from my CV, none invented. The HackAlem AI Guinness record is stated as the event's record. None found. |
| Exposed secrets | `grep` for e-mail addresses and phone-like numbers over `site/`: only an SVG `viewBox` matched; no keys, tokens or passwords; checker W2 and W3 PASS. None found. |
| Unnecessary packages | `package-lock.json` (1002 lines, `vite-starter` with a `vite` devDependency) was still there although Bolt.new wrote that it had removed the Vite scaffolding: deleted. No npm, no CDN, no framework is used. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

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
| CP2 Design | 2026-12-11 | ca0713f | none | Design (§4): sitemap, desktop and mobile wireframes (PlantUML salt), a sequence diagram of the language switch and a component diagram, the architecture, four design decisions with trade-offs, reuse policy for the font; §1 hosting subdomain, CP1 hash and the photo permission filled in |
| CP3 Prototype | 2026-12-11 | 6c64b8f, b24e575 | none | First AI output committed unchanged (ea7486d); a second Bolt.new prompt redesigned it into a pixel-art western night theme; I added the Press Start 2P font with its licence and a compressed photo without EXIF; fixed two layout defects seen in screenshots (the hero text panel covered the saloon sign; the nav wrapped onto two rows, so the burger menu now starts below 1480 px); clean-up of Vite leftovers (§5.2); §5 filled |
| CP4 Quality | 2026-12-11 | 78b5071, 87cb840, 06bba4e, a92f4ce | none | Translations table and translation review (§6); 16 tests, of them the executed ones with real output, the W3C check and the tester (§7); fixed the overflow at 320–360 px and replaced the WebP animation (403 on InfinityFree) with a GIF; agentic review by Claude Code, 7 findings accepted, 1 corrected, 1 rejected (§8); review fixes in `js/`, `lang/`, both pages, `.htaccess`, README and AGENTS.md |
| CP5 Launch | 2026-12-11 | d2938e1, 68282c2, the release commit (§9.1) | none | Checks on the deployed site (§9.2, T-11, T-14…T-16, T-18); T-15 found sideways scrolling on iPhone Safari, fixed in `css/style.css` and re-tested; launch and language screenshots in `evidence/`; launch record (§9.1); evaluations of all seven exchanges; the tester decision (§7.4); reflection (§10); AI_USAGE.md and submission.yml; release tag `tsis-01-release` |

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
| HVAC animation `media/hvac-td3-day.gif` (Featured work) | yes (alt) | yes (alt) | yes (alt) | My own output from my AlphaCenter HVAC project (`building_td3_day.gif`, 2.2 MB), reduced to 640×360, 64 colours, 372 KB | Own work; task project, not under NDA |
| MD video `media/md-ubiquitin.mp4` (Featured work) | yes (label) | yes (label) | yes (label) | My own molecular dynamics visualisation | Own work |
| Pixel font Press Start 2P (`site/fonts/PressStart2P-Regular.ttf`) | n/a | n/a | n/a | © 2012 The Press Start 2P Project Authors (CodeMan38); chosen at CP3 because it has all Kazakh letters (§4.5) | SIL Open Font License 1.1, licence in `site/fonts/OFL.txt`; self-hosted, no request to Google Fonts |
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
| Nav link to Home (`nav.home`) | navigation | Басты бет | Главная | Home |
| Nav link to Projects (`nav.projects`) | navigation | Жобалар | Проекты | Projects |
| Nav link to Contact (`nav.contact`) | navigation | Байланыс | Контакты | Contact |
| Hero button (`home.cta`) | button | Жобаларды көру | Смотреть проекты | See projects |
| Search / Reset buttons (`proj.search`, `proj.reset`) | button | Іздеу / Қалпына келтіру | Найти / Сбросить | Search / Reset |
| Search field label and placeholder (`proj.searchLabel`, `proj.placeholder`) | content | Жобалардан іздеу / Кілт сөзді жазыңыз | Поиск по проектам / Введите ключевое слово | Search projects / Type a keyword |
| Validation message, input shorter than 2 or longer than 30 (`proj.hint`) | validation | 2-ден 30-ға дейін таңба енгізіңіз. | Введите от 2 до 30 символов. | Please enter from 2 to 30 characters. |
| Empty search result (`proj.none`) | validation | Ешбір жоба табылмады. | Проекты не найдены. | No projects found. |
| Page title of index.html (`meta.indexTitle`) | metadata | Orynbassar Abylaikhan — Портфолио | Orynbassar Abylaikhan — Портфолио | Orynbassar Abylaikhan — Portfolio |
| Page title of privacy.html (`meta.privacyTitle`) | metadata | Құпиялық — Orynbassar Abylaikhan | Приватность — Orynbassar Abylaikhan | Privacy — Orynbassar Abylaikhan |
| Meta description of index.html (`meta.indexDesc`) | metadata | Орынбасар Абылайханның портфолиосы: ҚБТУ-дағы Ақпараттық жүйелер студенті — қолданбалы машиналық оқыту, NLP және молекулалық динамика. … | Портфолио Orynbassar Abylaikhan, студента информационных систем КБТУ: прикладное машинное обучение, NLP и молекулярная динамика. … | Portfolio of Orynbassar Abylaikhan, Information Systems student at KBTU: applied machine learning, NLP and molecular dynamics simulation. … |
| Role line (`home.role`) | content | Ақпараттық жүйелер студенті · Қолданбалы ML және NLP | Студент информационных систем · Прикладной ML и NLP | Information Systems student · Applied ML & NLP |
| Saloon sign (`hero.sign`) | content | САЛУН | САЛУН | SALOON |
| Featured work heading (`featured.heading`) | content | Таңдаулы жұмыстар | Избранные работы | Featured work |
| Privacy page heading (`privacy.heading`) | content | Құпиялық туралы мәлімдеме | Заявление о приватности | Privacy statement |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Bolt.new produced the kk and ru texts from my English content; I read them myself (Kazakh is my native language, Russian fluent), and a friend who studied at a Kazakh-language school read the Kazakh version on the deployed site and found it correct (§7.4) |
| How the switch keeps the visitor on the same page | `js/i18n.js` replaces the text of every `[data-i18n]` element in place, without reloading, so the scroll position and the current section stay; the choice is saved in `localStorage` (`lang`) and written into the URL as `?lang=`, so a reload or the move to `privacy.html` opens in the same language (AC-02, AC-03). All three dictionaries have the same 140 keys (checked with Node: kk 140, ru 140, en 140). |
| `lang` attribute per language | Both pages are served with `<html lang="en">` as the default; `i18n.js` sets `document.documentElement.lang` to `kk`, `ru` or `en` on every switch, together with `<title>` and the meta description |
| UTF-8 and Kazakh letters checked on the deployed site | Both pages declare `<meta charset="UTF-8">`; on https://abylaikhan-portfolio.site.je/?lang=kk the Kazakh letters display in the pixel font ("Қызығушылықтар", "Тәжірибе"), checked by my friend (§7.4) |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-05, NFR-03 | T-05, T-14 | PASS |
| AC-02 | FR-07 | T-02, T-14 | PASS |
| AC-03 | FR-07 | T-03, T-14 | PASS |
| AC-04 | FR-04, FR-01 | T-01, T-14 | PASS |
| AC-05 | FR-06, NFR-06 | T-01, checker W3 | PASS |
| AC-06 | FR-08 | T-05 | PASS |
| AC-07 | FR-01, NFR-02 | T-04 (FAIL), T-13 (PASS after the fix), T-15 | PASS |
| AC-08 | FR-09, FR-10 | T-03, T-14 | PASS |
| AC-09 | FR-14 | T-06 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | For every link in the main nav, look up the element with the id in its `href` | 9 links, every target exists | 9 nav links, 0 targets missing | PASS | Local copy of site/, headless Microsoft Edge (Chromium), Windows 11; run by Claude Code with a test script |
| T-02 | language switching | Open `?lang=en`, click KZ | `<html lang="kk">`, texts in Kazakh, KZ `aria-pressed="true"` | lang=kk, nav.projects = "Жобалар", title "Orynbassar Abylaikhan — Портфолио", aria-pressed=true (scroll position could not be checked headless: scrollY stayed 0) | PASS | Local copy of site/, headless Microsoft Edge (Chromium), Windows 11; run by Claude Code with a test script |
| T-03 | language switching | After T-02, read `localStorage` and the URL | `lang=kk` stored, `?lang=kk` in the URL | localStorage.lang = kk, URL search = ?lang=kk; links to privacy.html carry no `?lang`, the language travels through localStorage | PASS | Local copy of site/, headless Microsoft Edge (Chromium), Windows 11; run by Claude Code with a test script |
| T-04 | responsive layout | Load the page in Kazakh in iframes 320, 360, 768, 1024, 1920 px wide; compare `scrollWidth` with `clientWidth` | no horizontal scrolling at any width | 320: 361 > 305, 360: 361 > 345 (header language switch and the heading "Қызығушылықтар" overflow); 768, 1024, 1920: equal | FAIL | Local copy of site/, headless Microsoft Edge (Chromium), Windows 11; run by Claude Code with a test script |
| T-05 | links | Collect every `a[href^="http"]` | each opens in a new tab with `rel="noopener noreferrer"` | 10 external links, 0 without `target="_blank"` and `rel="noopener"` | PASS | Local copy of site/, headless Microsoft Edge (Chromium), Windows 11; run by Claude Code with a test script |
| T-06 | forms | Submit "a", then "PyTorch", then "zzzz", then 31 characters, then Reset | short/long input: validation message, no filtering; "PyTorch": 1 card; "zzzz": "no projects" message; Reset: all cards | "a": "2-ден 30-ға дейін таңба енгізіңіз.", 4/4 cards; "PyTorch": 1 card; "zzzz": 0 cards, "Ешбір жоба табылмады."; 31 chars: the same validation message; Reset: 4 cards | PASS | Local copy of site/, headless Microsoft Edge (Chromium), Windows 11; run by Claude Code with a test script |
| T-07 | accessibility | Count images without alt, inputs without a label, h1 elements, the skip link | 0, 0, exactly 1, present | 1 img, 0 without alt; 1 input, 0 unlabelled; 1 h1; skip link present | PASS | Local copy of site/, headless Microsoft Edge (Chromium), Windows 11; run by Claude Code with a test script |
| T-08 | browser compatibility | Run one DevTools-protocol script in both browsers: load index.html and privacy.html in kk/ru/en collecting console errors; T-01; switch kk/ru/en; burger menu at 800 px (open, Escape, focus) and hidden at 1600 px; T-06 search; T-05; T-07; T-09; overflow at 320/768/1440 px in three languages; T-12 reduced motion; compare the outputs | the same results in both browsers, 0 console errors | 13 of 13 checks PASS in both, the two outputs identical except the version line; 0 console errors. (The first run gave FAIL for the burger in both browsers: my test expected no burger at 1440 px, but the design shows it below 1480 px; I corrected the test to 1600 px and re-ran.) Limitation: both are Chromium engines; another engine is covered by the phone test T-15 | PASS | Local copy of site/, headless Microsoft Edge 158.0.4370.61 and Google Chrome 157.0.8103.81, Windows 11; run by Claude Code (Exchange 7 in ai-evidence.md) |
| T-09 | error handling | Delete the Kazakh key `home.cta` at run time, switch RU → KZ | the element falls back to English, never empty | the element shows "See projects" | PASS | Local copy of site/, headless Microsoft Edge (Chromium), Windows 11; run by Claude Code with a test script |
| T-10 | deployed-site | Open the Featured work card on the public URL after the first upload of the HVAC animation | the animation shows | `media/hvac-td3-day.webp` answered 403 Forbidden (InfinityFree blocks .webp); the alt text was shown instead of the image | FAIL | Public URL, Chrome, Windows 11 (observed by me) |
| T-11 | deployed-site | Open http://abylaikhan-portfolio.site.je/ (without s) | redirect to https://, valid certificate (padlock) | redirected to https://, the padlock is shown | PASS | Public URL, Google Chrome on Windows 11; run by me |
| T-12 | accessibility | Read the computed `animation-name` of the fan and the smoke with and without `--force-prefers-reduced-motion` | animations run normally and stop under reduced motion | without the flag: sl-fan, sl-smoke; with the flag: none, none | PASS | Local copy of site/, headless Microsoft Edge (Chromium), Windows 11; run by Claude Code with a test script |
| T-13 | responsive layout | Repeat T-04 after the CSS fix (wrapping header, smaller h2 below 768 px), in Kazakh and English | no horizontal scrolling | 320: 305 = 305 (kk and en), 360: 345 = 345 | PASS | Local copy of site/, headless Microsoft Edge (Chromium), Windows 11; run by Claude Code with a test script |
| T-14 | deployed-site | On the public URL click every nav link, switch KZ / RU / EN in the middle of the page, open Privacy from the footer, click a "Code" link | every path works, the page stays in place, Privacy opens in the chosen language, GitHub opens in a new tab | every path worked as expected (screenshots evidence/lang-kk.png, lang-ru.png, lang-en.png) | PASS | Public URL, Google Chrome on Windows 11; run by me |
| T-15 | responsive layout | Open the public URL on my phone, open the burger menu, scroll the whole page | menu opens with all links, no horizontal scrolling | the menu opens; **the page can be scrolled sideways** (evidence/launch-mobile.png). Chromium at 320, 360, 375, 390 and 414 px shows no overflow, so the cause is specific to Safari; fixed in `css/style.css` (`html`: `text-size-adjust: 100%`, `overflow-x: clip`; `body`: `overflow-x: clip`), re-test T-18 | FAIL | Public URL, iPhone XS, Safari; run by me |
| T-16 | deployed-site | After the GIF fix, reload the Featured work card on the public URL | the HVAC animation plays; the video has the frame and starts by itself when on screen | the GIF plays, the frame shows, the video starts by itself | PASS | Public URL, Google Chrome on Windows 11; run by me |
| T-17 | accessibility | Scroll the featured video into view and away again, with and without `--force-prefers-reduced-motion`, and read `paused` and `readyState` | off screen nothing is loaded; in view it plays muted; out of view it pauses; under reduced motion it never starts | without the flag: off screen paused, readyState 0; in view playing, readyState 4; scrolled away paused. With the flag: paused and readyState 0 all the time | PASS | Local copy of site/, headless Microsoft Edge (Chromium) driven over the DevTools protocol in real time, Windows 11; run by Claude Code |
| T-18 | responsive layout | Repeat T-15 after the Safari fix: open the public URL on the iPhone, scroll the whole page sideways and down | no horizontal scrolling; the header stays at the top while scrolling | no sideways scrolling any more; the header stays at the top down to the footer (evidence/mobile-after-safari-fix.png) | PASS | Public URL, iPhone XS, Safari; run by me |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Test script in headless Microsoft Edge (Chromium), run by Claude Code on a local copy | navigation anchors, language switch, persistence, the search form, alt/labels/h1/skip link, external link attributes, missing-key fallback | 7 PASS (T-01, T-02, T-03, T-05, T-06, T-07, T-09) |
| iframe width test in headless Edge | `scrollWidth` vs `clientWidth` at 320, 360, 768, 1024, 1920 px | first run FAIL at 320 and 360 px (T-04), PASS after the fix (T-13) |
| Node.js | the three dictionaries load and have the same keys | kk 140, ru 140, en 140 |
| `python tests/check_tsis.py` (course checker) | site files: entry page, clean, no student ID or phone, AGENTS.md, three languages, UTF-8, title, alt | W1–W6 PASS |
| W3C Nu HTML Checker (validator.w3.org, file upload, vnu 26.12.10) | HTML validity of index.html and privacy.html | both: "Document checking completed. No errors or warnings to show." (only Info notes about the trailing slash on void elements: 6 in index.html, 4 in privacy.html) |

```text
T-01 | PASS | 9 nav links, 0 targets missing
T-02 | PASS | lang=kk, nav.projects="Жобалар", title="Orynbassar Abylaikhan — Портфолио", scrollY 0->0, aria-pressed=true
T-03 | PASS | localStorage.lang=kk, URL search=?lang=kk, privacy links=privacy.html
T-06 | PASS | "a" -> msg "2-ден 30-ға дейін таңба енгізіңіз.", 4/4 cards; "PyTorch" -> 1 card(s) msg ""; "zzzz" -> 0 cards, msg "Ешбір жоба табылмады."; 31 chars -> "2-ден 30-ға дейін таңба енгізіңіз."; Reset -> 4 cards
T-07 | PASS | 1 img, 0 without alt; 1 input, 0 unlabelled; h1 count 1; skip link true
T-05 | PASS | 10 external links, 0 without target=_blank + rel=noopener
T-09 | PASS | kk key home.cta deleted -> element shows "See projects"

width test, Kazakh, before the fix:
W=320 client=305 scroll=361
W=360 client=345 scroll=361
W=768 client=753 scroll=753
W=1024 client=1009 scroll=1009
W=1920 client=1905 scroll=1905
overflowing at 360: DIV.lang-switch right=361, BUTTON (EN) right=361, H2 "Қызығушылықтар" right=352
after the fix:
W=320 client=305 scroll=305   (kk and en)
W=360 client=345 scroll=345

reduced motion: without flag fan=sl-fan smoke=sl-smoke; --force-prefers-reduced-motion fan=none smoke=none

after the review fixes (R1, R2):
T-03 | PASS | localStorage.lang=kk, URL search=?lang=kk, privacy links=privacy.html?lang=kk
search sequence: after PyTorch: 1/4 visible; then "a": 4/4 visible, message="Please enter from 2 to 30 characters."

featured video autoplay (T-17), Edge over the DevTools protocol:
  no flag:  at load (off screen): paused=true readyState=0 | in view: paused=false readyState=4 | after scrolling away: paused=true
            log: reduce=false | IO cb false | IO cb true | play() called | play resolved | IO cb false
  --force-prefers-reduced-motion: paused=true readyState=0 at all three moments; log: reduce=true
  frame: border=4px rgb(255, 176, 0) padding=4px

T-08 browser compatibility, DevTools-protocol script, run 1 (only the differing line; all other lines as in run 2):
Edge:   Burger menu | FAIL | 1440 px: burger display=block; 800 px: burger visible=true, click opens (is-open, aria-expanded=true)=true, Escape closes=true, focus back on the button=true
Chrome: Burger menu | FAIL | 1440 px: burger display=block; 800 px: burger visible=true, click opens (is-open, aria-expanded=true)=true, Escape closes=true, focus back on the button=true
run 2, after correcting the test to 1600 px:
BROWSER Edg/158.0.4370.61
C1 load, console | PASS | index.html and privacy.html in kk, ru, en: 0 console errors/exceptions
T-01 navigation | PASS | 9 nav links, 0 targets missing
T-02/03 switch to kk | PASS | lang=kk, nav.projects="Жобалар", aria-pressed=true, localStorage=kk, URL ?lang=kk, privacy link privacy.html?lang=kk, scrollY 0->0
T-02/03 switch to ru | PASS | lang=ru, nav.projects="Проекты", aria-pressed=true, localStorage=ru, URL ?lang=ru, privacy link privacy.html?lang=ru, scrollY 0->0
T-02/03 switch to en | PASS | lang=en, nav.projects="Projects", aria-pressed=true, localStorage=en, URL ?lang=en, privacy link privacy.html?lang=en, scrollY 0->0
Burger menu | PASS | 1600 px: burger display=none; 800 px: burger visible=true, click opens (is-open, aria-expanded=true)=true, Escape closes=true, focus back on the button=true
T-06 search form | PASS | "PyTorch" -> 1/4; then "a" -> 4/4, msg "Please enter from 2 to 30 characters.", focus in field=true; "zzzz" -> 0, msg "No projects found."; 31 chars -> msg "Please enter from 2 to 30 characters."; Reset -> 4
T-05 external links | PASS | 10 external links, 0 without target=_blank + noopener
T-07 accessibility basics | PASS | 1 img, 0 without alt; 1 input, 0 unlabelled; 1 h1; skip link true
T-09 missing key fallback | PASS | kk key deleted -> "See projects"
T-04/13 overflow | PASS | kk 320: 305 = 305; kk 768: 753 = 753; kk 1440: 1425 = 1425; ru 320: 305 = 305; ru 768: 753 = 753; ru 1440: 1425 = 1425; en 320: 305 = 305; en 768: 753 = 753; en 1440: 1425 = 1425
T-12 reduced motion | PASS | normal: fan=sl-fan smoke=sl-smoke; reduce: fan=none smoke=none
C1 errors during the whole run | PASS | 0 console errors/exceptions in all steps
BROWSER Chrome/157.0.8103.81
C1 load, console | PASS | index.html and privacy.html in kk, ru, en: 0 console errors/exceptions
T-01 navigation | PASS | 9 nav links, 0 targets missing
T-02/03 switch to kk | PASS | lang=kk, nav.projects="Жобалар", aria-pressed=true, localStorage=kk, URL ?lang=kk, privacy link privacy.html?lang=kk, scrollY 0->0
T-02/03 switch to ru | PASS | lang=ru, nav.projects="Проекты", aria-pressed=true, localStorage=ru, URL ?lang=ru, privacy link privacy.html?lang=ru, scrollY 0->0
T-02/03 switch to en | PASS | lang=en, nav.projects="Projects", aria-pressed=true, localStorage=en, URL ?lang=en, privacy link privacy.html?lang=en, scrollY 0->0
Burger menu | PASS | 1600 px: burger display=none; 800 px: burger visible=true, click opens (is-open, aria-expanded=true)=true, Escape closes=true, focus back on the button=true
T-06 search form | PASS | "PyTorch" -> 1/4; then "a" -> 4/4, msg "Please enter from 2 to 30 characters.", focus in field=true; "zzzz" -> 0, msg "No projects found."; 31 chars -> msg "Please enter from 2 to 30 characters."; Reset -> 4
T-05 external links | PASS | 10 external links, 0 without target=_blank + noopener
T-07 accessibility basics | PASS | 1 img, 0 without alt; 1 input, 0 unlabelled; 1 h1; skip link true
T-09 missing key fallback | PASS | kk key deleted -> "See projects"
T-04/13 overflow | PASS | kk 320: 305 = 305; kk 768: 753 = 753; kk 1440: 1425 = 1425; ru 320: 305 = 305; ru 768: 753 = 753; ru 1440: 1425 = 1425; en 320: 305 = 305; en 768: 753 = 753; en 1440: 1425 = 1425
T-12 reduced motion | PASS | normal: fan=sl-fan smoke=sl-smoke; reduce: fan=none smoke=none
C1 errors during the whole run | PASS | 0 console errors/exceptions in all steps
diff of the two outputs (without the version line): no differences

W3C Nu HTML Checker, index.html:   Document checking completed. No errors or warnings to show. (6 Info: trailing slash on void elements)
W3C Nu HTML Checker, privacy.html: Document checking completed. No errors or warnings to show. (4 Info: trailing slash on void elements)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| A friend who studied at a Kazakh-language school (not a developer) | Opened the deployed site, read the Kazakh version and checked that the Kazakh letters (ә ғ қ ң ө ұ ү һ і) display correctly; switched the languages, opened the menu, read the content; I asked what they think and whether everything works | The Kazakh texts are correct and the letters display; languages and the menu switch; the design is "excellent" and the information is real. Three remarks: (1) the Eurasian Fashion Week item is not needed; (2) the video should have a frame; (3) the video should probably play by itself | (1) kept: the Eurasian Fashion Week item is real experience with a real event, deadline and team, and it shows range beyond code; the tester is not the target audience (recruiters, teacher), and one opinion is not enough to remove verified content. (2) corrected: an amber pixel frame with a dark wood ring around both featured media (`css/style.css`, `.featured-media`). (3) corrected partly: the muted video plays by itself only while it is on screen, never under reduced motion, controls kept (`js/scene.js`); a plain `autoplay` would load 2.5 MB at once and break NFR-01 (T-17) |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Free InfinityFree SSL certificate issued; `.htaccess` redirects HTTP to HTTPS with a 301 | `site/.htaccess`; T-11 on the public URL |
| Input validation | The only input is the project search: trimmed, 2–30 characters, otherwise a translated message and no filtering; it is never sent anywhere and is matched as plain text (no `innerHTML`) | T-06; `site/js/search.js` |
| Secret handling | The site has no keys, tokens or passwords; hosting and GitHub credentials are kept out of the repository and out of every prompt | `grep` in §5.2; checker W2 PASS |
| Authentication (`none`, or the threat model) | none: a public static portfolio, nothing to protect behind a login | §2.1 Exclusions |
| Graceful failure | A missing translation key falls back to English (T-09); when the `.webp` animation was blocked by the host the alt text was shown (T-10); if `localStorage` throws, `?lang=` still carries the language; the MD video is not preloaded and has a link fallback | T-09, T-10; `site/js/i18n.js` |
| Backup of source files | The source is in Git, pushed to GitHub (branch `tsis-01`, PR #19); the deployed files are a copy of `site/` | `git log` of `tsis-01` |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | Every Bolt.new prompt quotes the requirement IDs it implements (FR-01…FR-14, NFR-01…NFR-07); the review prompt points to report §2.2–§2.3 and asks to name the requirement of each finding |
| Repository map | The first prompt lists the whole file structure of `site/` (pages, `css/`, `js/`, `lang/`, `fonts/`, README, AGENTS.md), taken from the architecture in §4.3; the review prompt lists every file to read |
| Constraints | Static only, no npm/build/CDN/framework, InfinityFree hosting, three complete languages with Kazakh letters, privacy rules (no phone, e-mail, grades, student ID), contrast ≥ 4.5:1, reduced motion, page < 1 MB; the redesign prompts list what must NOT change (ids, i18n keys, scripts, content) |
| Relevant files | Bolt.new worked on the open project; the redesign prompts named the files to change (`css/style.css`, decorative markup, `js/scene.js`) and the ones to keep; Claude Code read the files from the repository itself |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

Reviewing agent: Claude Code (Claude Opus 5.5) in VS Code; the full response is Exchange 4 in
`ai-evidence.md`.

```text
Review the code in tsis-01/site/ (index.html, privacy.html, css/style.css, js/i18n.js, js/search.js, js/menu.js, js/scene.js, lang/*.js, .htaccess, README.md, AGENTS.md) as a code reviewer. Check it against my requirements in tsis-01/report.md §2.2–§2.3 (FR-01…FR-14, NFR-01…NFR-07, AC-01…AC-09), and separately for security, accessibility (WCAG 2.1 AA) and maintainability. For every finding give: the file and line, the requirement it concerns, what is wrong, how you verified it, and a concrete fix. Rank the findings by severity. Do not change any file; I will decide what to accept.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | R1: carry `?lang=` in the links between index.html and privacy.html (FR-07, AC-03) | accepted | The language must not depend on localStorage alone; I confirmed the links had no `?lang` (T-03 output) | `js/i18n.js` rewrites the page links in `apply()`; re-run of T-03: "privacy links=privacy.html?lang=kk" |
| 2 | R3: the neon flicker script selects `.scene-svg .neon`, which does not exist (dead code) | accepted | I checked with grep: the neon rect is inside `.sign-svg`; the feature described in Exchange 2 never ran | `js/scene.js` selector changed to `.sign-svg .neon` |
| 3 | R4: AGENTS.md, README.md and menu.js still say "no `<img>`" and "burger under 768 px" | accepted | A future agent following AGENTS.md would break the real 1480 px breakpoint and the media | AGENTS.md, README.md, `js/menu.js` updated (also: never use `.webp` on InfinityFree) |
| 4 | R6 + R7: logo link named "AO"; language buttons announced as "KZ", "RU", "EN" (WCAG 2.4.4, 3.1.2) | accepted | Screen-reader users could not tell where the logo leads or which language a button selects | logo `aria-label` translated through `common.home` in kk/ru/en; buttons have `aria-label="Қазақша"/"Русский"/"English"` and `lang` |
| 5 | R8: Escape closes the burger menu but loses the focus | accepted | Keyboard users would land nowhere | `js/menu.js`: Escape closes only an open menu and calls `button.focus()` |
| 6 | R9: no security headers in `.htaccess` | accepted | Cheap protection against clickjacking and MIME sniffing; the pages have no inline scripts or styles, so a strict CSP fits | added inside `<IfModule mod_headers.c>` so the site keeps working if the free host lacks mod_headers |
| 7 | R2: an invalid query after a valid search keeps the old filter (AC-09); the agent proposed `showAll()` | corrected | The agent was right that the list must match the box, but showing all cards alone leaves the visitor to find the field again; I also return the focus to the field and select the text | `js/search.js`: `showAll(); input.focus(); input.select();` — sequence test: "after PyTorch: 1/4 visible; then "a": 4/4 visible" |
| 8 | R5: move the 73 KB inline saloon SVG into one cached file `img/saloon.svg` | rejected | Real but not urgent: both pages still load under 1 MB, the scene is generated by `design/gen_saloon.py` so both copies are produced the same way, and moving the CSS animations into the SVG file before the deadline risks breaking the backdrop; kept as a known limitation and the next improvement | §9.1 Known limitations |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://abylaikhan-portfolio.site.je |
| Final commit | b2df52f (tagged `tsis-01-release`; the site files on the host are this version) |
| Release tag | tsis-01-release |
| Launch date | 2026-12-11 |
| Hosting limitations | InfinityFree free plan. It answers 403 Forbidden for `.webp` files (T-10), so the HVAC animation is a GIF. It sends a JavaScript check to clients that are not browsers, so `curl` and other scripts cannot fetch the pages: automated tests ran on a local copy, and the deployed site was checked by hand (§9.2). No SSH or git deploy: files are uploaded by hand through the File Manager, so a forgotten file shows the old version (this happened once, see §7). It is not known whether the host allows `mod_headers`, so the security headers are inside `<IfModule>` and may be absent. The free subdomain `site.je` is the host's, not my own domain |
| Known limitations | The 73 KB saloon backdrop is inline SVG in both pages instead of one cached file (review finding R5, rejected for now). The MD video is 2.5 MB; it loads only when it comes on screen. Without JavaScript the site shows English only (design decision 3). Automated browser tests covered two Chromium browsers (T-08); another engine only on my phone (T-15). The check that the page does not jump when the language changes was not measurable in headless mode (scrollY stayed 0) |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | kk, ru and en switch on the public URL; Kazakh letters display in the pixel font (T-14, §6.2, evidence/lang-*.png) |
| Every navigation path | PASS | every nav link, Privacy from the footer, the "Code" links; http:// redirects to https:// (T-11, T-14) |
| Every asset (images, fonts, styles) | PASS | styles, the pixel font, the saloon backdrop, the HVAC GIF and the MD video load (T-16); the WebP failed before and was replaced (T-10) |
| Every form | PASS | the project search on the public URL works (the only form; it sends nothing to a server) |
| Mobile layout | PASS | T-15 failed on iPhone XS Safari (sideways scrolling); after the fix in css/style.css the re-test T-18 passes |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The last run of `python tests/check_tsis.py` passes all 26 checks |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
At the start, my first prompt to Bolt.new was very detailed: all 14 FR and 7 NFR by ID, the file structure, the language switch logic and strict privacy rules. Basically, I wanted the AI to follow my plan and not invent anything. The first output (ea7486d) followed the stack well: static HTML, CSS and JS, three language files with the same keys and no npm. But Bolt said it removed the Vite starter, and package-lock.json was still there, so I deleted it myself. The design was also not pixel-art at all, it looked cheap with a plain monospace font.
So I made two more design iterations. The second one gave the pixel western night theme with the Press Start 2P font. I chose this font after checking 7 open pixel fonts, because only it has all Kazakh letters. The third one moved the saloon inside and put the backdrop behind the whole page. It also gave dark wood panels for readable text and the Featured work block with my real HVAC animation and MD video. I removed my photo, because at 220 px it looked low quality and the site does not need a face.
Here, the most important lesson was that the AI report about its own work is not proof. Bolt said the neon flickers, but the selector was wrong and it never worked. The review by Claude Code found this (R3). It also found that links did not carry ?lang= (R1) and that an invalid search kept the old filter (R2). I accepted 7 findings, corrected 1 and rejected 1. For R2 I did not take the fix as it was: I also return focus to the search field.
I verified things with tests, not with trust. The automated tests showed horizontal scrolling at 320 and 360 px in Kazakh (T-04), because the long word "Қызығушылықтар" and the language switch did not fit. I fixed the CSS and T-13 passed. On the deployed site the .webp animation gave 403 Forbidden, so I converted it to GIF. On my iPhone the page scrolled sideways in Safari, while Chromium showed no problem. After the fix T-18 passed. This showed me that testing only in Chromium is not enough. My friend checked the Kazakh text and the letters on the real site. I added the video frame he asked for and made the video play only on screen, but I kept Eurasian Fashion Week because it is real experience.
There are still limitations. The 73 KB saloon SVG is copied inline in both pages, so it loads twice. The MD video is 2.5 MB. Without JavaScript the site is English only. Automated tests ran only in Chromium browsers. Also, the free hosting blocks .webp and scripts like curl, and there is no git deploy, so I upload files by hand.
The next improvement is to move the saloon scene into one cached file, img/saloon.svg, and re-encode the video to about 1 MB. Overall, vibe coding saved me a lot of time on markup and design. But the real work was writing clear requirements, checking every claim and testing on real devices.
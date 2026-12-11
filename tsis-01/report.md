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
| Exact model (with its version, or `not displayed`) | TODO: check in Bolt.new after the first generation |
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
| CP3 Prototype | | | | |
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
| Photo of me on Charles Bridge, Prague (About section) | n/a | n/a | n/a | My own photo, taken during my academic mobility; photographer: a friend | The friend who took it agreed to publication; only I am in the photo; EXIF metadata removed |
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
| Photo of myself | public | A recruiter can match the profile to a face; only I am in it, no home or school location is visible, EXIF (GPS) metadata is stripped |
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
| Pixel font for headings only (body text uses the system font stack, for readability) | `site/fonts/`, headings of both pages | Chosen and licence-checked at CP3: must be SIL OFL 1.1 (or equally free), self-hosted, and must contain the Kazakh letters ә ғ қ ң ө ұ ү һ і |
| No template, no CSS framework, no icon set, no JavaScript library | — | — |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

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

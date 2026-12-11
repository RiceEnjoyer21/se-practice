# AI Usage Disclosure — TSIS #01

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced. Every claim on your website is yours.

| Tool / platform | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Bolt.new | Free plan; agent mode "Bolt Agent Standard"; model not displayed | first version (Task 4), then two redesign prompts (pixel-art western theme, saloon interior): Exchanges 1–3 | Every file in `site/` at ea7486d, 6c64b8f and b24e575: pages, `css/style.css`, `js/*.js`, `lang/*.js`, `README.md`, `AGENTS.md`, `.htaccess` |
| Claude Code in VS Code | Claude Opus 5.5 (claude-opus-5-5) | agentic review (Task 7): read-only review (Exchange 4), then the fixes I accepted (§8.3) | review: none; fixes: `site/js/i18n.js`, `search.js`, `menu.js`, `scene.js`, `site/lang/*.js`, `site/index.html`, `site/privacy.html`, `site/.htaccess`, `site/README.md`, `site/AGENTS.md` |
| Bolt.new (same as above) | Free plan, model not displayed | translations (Task 5): the kk and ru texts in the first version, from my English content; I reviewed them, and a friend from a Kazakh-language school checked the Kazakh version (§6.2, §7.4) | `site/lang/kk.js`, `site/lang/ru.js` |
| Claude Code in VS Code | Claude Opus 5.5 (claude-opus-5-5) | Guiding me through the TSIS steps; putting my answers (written in Russian) into the report in English; checking my requirements for contradictions (Exchange 5); writing the Bolt.new prompts with me; the PlantUML diagrams; the saloon backdrop generator; removing Bolt.new leftovers; re-encoding the HVAC animation as GIF (Exchange 6); layout fixes (overflow at 320–360 px, media frame), the video autoplay; writing and running the automated tests T-01…T-17 and T-08 in Edge and Chrome (Exchange 7) | `report.md`, `ai-evidence.md` (pasting the exchanges), `design/*`, `site/css/style.css`, `site/index.html`, `site/privacy.html`, `site/js/scene.js`, `site/media/hvac-td3-day.gif`, `site/fonts/` (font and licence added) |

**I used only free plans and free tokens; I bought no subscription, host or domain:** yes / no

**Every fact about me on the website is true, and I checked every sentence the AI wrote about me:** yes / no

**No student ID, home address, phone number, grades or documents are published:** yes / no

**I have permission for every photo or detail about another person on the site:** yes / no

**I reviewed every translation myself; automated translation only assisted:** yes / no

**Every important finding of the agentic review was verified by me before I acted on it:** yes / no

**The requirements, the privacy decisions, the design decisions, the test verdicts, the review
decisions and the reflection are my own judgement, written by me:** yes / no

**Every prompt and response in ai-evidence.md is pasted unedited, and every test result in report.md
was observed:** yes / no

**No credentials of any kind (hosting, e-mail, platform, test accounts) are anywhere in `tsis-01/`:** yes / no

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. You will be asked to explain your code at the defence. -->

Signed: <your name>
Date:

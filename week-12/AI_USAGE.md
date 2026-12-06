# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (VS Code extension) | Claude Opus 5.5 (`claude-opus-5-5`) | the code-based build, with the deck's implementation prompt (Task 3) | `app/src/contract.ts`, `validation.ts`, `availability.ts`, `availability.test.ts` (new), `app/src/App.tsx` (rewritten), `app/AGENTS.md` |
| none (Gemini in Google Sheets not used) | — | the low-code build: the builder's own AI, if you used it (Task 4) | none; the formulas were drafted by Claude Code in chat (see below) and typed, fixed and tested in the sheet by me |
| ChatGPT (chatgpt.com, free plan, new chat) | not displayed | the comparison, with the deck's comparison prompt (Part 8) | none — a chat |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes
<!-- Name anything you accepted without reading. -->

**The contract and T1–T8's expected results were committed before either build:** yes
<!-- 7a175a6 (contract) comes before 4e1ad9b (code build) and be55f45 (low-code build). -->

**No booking rule was changed to make one build pass:** yes
<!-- The fixes were to the form (noValidate) and to the sheet's cells and formulas (locale, values instead of formulas, COUNTIFS → SUMPRODUCT, sheet name); the rules and their order stayed as in README §3.3. -->

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes

**I tested only my own builds and my own account in §8:** yes

**I labelled every claim in §9.3 after checking it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
Claude Code (Claude Opus 5.5), the Task 3 assistant, also: drafted the Google Sheets formulas and
told me what to type in each cell; diagnosed the sheet's errors from my screenshots (locale `,`/`;`,
values instead of formulas, time format, `COUNTIFS` → `SUMPRODUCT`, `#REF!` from the sheet name, the
text start cell in T7); ran the code-based T1-T8 and hostile inputs on the page in headless Chrome
and took `baseline.png`, `code-desktop.png`, `code-narrow.png`; cut my account name and e-mail out
of `lowcode-sharing.png`; ran `npm audit`, the checker and the §9.3 checks (the `.xlsx` contents,
`vite preview`); built `comparison-input.md` for ChatGPT; drafted the text of `lab-report.md` §1-§9,
this file and `submission.yml`, including the reconstruction of the low-code minutes from screenshot
times. The §10 reflection is mine. The low-code build, its T1-T8 runs and their screenshots are mine.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
none

Signed: Abylaikhan
Date: 6 Dec. 2026

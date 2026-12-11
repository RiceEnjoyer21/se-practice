# AI Usage Disclosure — Week 13

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (VS Code extension) | Claude Opus 5.5 (`claude-opus-5-5`) | the change and the regression test (Parts 3–4): wrote the new `too_long` message, the C3/C2 tests and, after hnzwii's review, the 150-minute test; also `app/README.md`, the `coverage/` line in `.gitignore`, ran C1–C7 and the suite, and formatted lab-report.md | `week-13/app/src/validation.ts`, `week-13/app/src/availability.test.ts`, `week-13/app/README.md`, `week-13/app/.gitignore`, `week-13/evidence/fix.diff`, `week-13/lab-report.md`, `week-13/submission.yml`, `week-13/AI_USAGE.md` |
| ChatGPT (free) | not displayed | the simulated AI-agent review (Part 7) | none — a chat, read-only |
| ChatGPT (free) | not displayed | the background-agent task, with the deck's prompt (Part 8) | none — a chat |

**Every line of the change and the test was read by me before I committed it:** yes
<!-- Name anything you committed without reading. -->

**My pull request was approved by a classmate, never by me or by a second account of mine:** yes

**My reviewer never pushed, merged or committed a suggestion in my repository:** yes

**The review comments I wrote on my classmate's PR are my own, not an assistant's:** no — I wrote none: my classmate did not open a PR before the deadline (lab-report.md §9.5, L8)

**I classified every AI finding in §8.2 after checking it myself:** yes
<!-- Claude Code pointed me to the lines to check (validation.ts:31 and :58, App.tsx:152, availability.test.ts:141-147, a search for '180'); I opened them and agreed with each classification. -->

**I used another assistant as well (to write the issues, the PR description, to explain an error …):** yes
<!-- If "yes": which one, the exact model, and for which part. -->
Claude Code, Claude Opus 5.5: drafted the text of issues #20 and #21, the PR #22 description, the background-agent task of §9.2 (from ChatGPT's answer, with the corrections listed there), and explained each step of the workflow in Russian.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
Nothing.

Signed: Abylaikhan Orynbassar
Date: 2026-12-11

# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (VS Code extension) | Claude Opus 5.5 (`claude-opus-5-5`) | the feature: mock adapter, explain.ts, the button (Task 3) | `app/src/booking.ts`, `app/src/explain.ts`, `app/src/App.tsx` |
| ChatGPT (chatgpt.com) | free plan, model not displayed | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| ChatGPT (chatgpt.com) | free plan, model not displayed | read-only agentic review (Task 6) | none — "Do not edit files" |
| Claude Code (VS Code extension) | Claude Opus 5.5 (`claude-opus-5-5`) | the two fixes (Task 7) | `app/src/explain.ts`, `app/src/explain.test.ts` (V2); `app/src/App.tsx` (V1) |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes
<!-- Name anything you accepted without reading. -->
`booking.ts` and `App.tsx` through `git diff`, and the new `explain.ts` in full through
`git diff --no-index`, before the commit.

**No API key, token or provider call is anywhere in `app/src/`:** yes

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes
<!-- If it edited anything, say what and how you undid it. -->
It was a web chat with one attached text file and no access to the repository.

**I labelled every finding in §7.3 after verifying it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
Claude Code (Claude Opus 5.5), the same assistant that built the feature, also wrote
`explain.test.ts` (Task 5), prepared the review bundle for ChatGPT, ran the verification scripts of
§7.3 and drafted the text of `lab-report.md`, `AI_USAGE.md` and `submission.yml`. The §10 reflection
is mine, I read and checked everything else; the manual checks on the page (§6.1 UI row, the V1 reproduction
and re-check) and the screenshots are mine.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes

**Anything I accepted from the AI without fully understanding it:** none
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: Abylaikhan
Date: 29 Nov. 2026

# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (VS Code extension) | claude-opus-5-5 | code-based implementation (Task 2), both fixes (findings 1 and 5) | `code/validate.js`, `code/logic.js`, `code/ui.js`, `code/index.html`, `code/selfcheck.js`, `code/README.md` |
| Claude Code (VS Code extension), new session in Plan mode | claude-opus-5-5 | read-only code review (Task 5) | none — "do not modify files" |
| Claude Code (VS Code extension) | claude-opus-5-5 | Google Sheets formulas (Task 3), SAST/DAST commands (Task 6), first drafts of report tables (AC, test cases, findings evidence, threat model, matrix, appendix) that I reviewed | `lowcode/configuration.md`, `report.md`; the spreadsheet itself was built by me by hand |

**The low-code platform's built-in AI:** not used (Gemini in Google Sheets was not used; the formulas came from Claude Code, see report section 11.1).

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** yes

**The eight test cases in report.md §5 were written before I built either version:** yes

**No simulated or mocked result is counted as PASS:** yes

**I tested only my own application, on my own machine or my own free account:** yes

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** yes

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes

**Anything I accepted from the AI without fully understanding it:** none

Signed: Abylaikhan Orynbassar
Date: 07.12.2026

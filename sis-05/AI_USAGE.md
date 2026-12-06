# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (VS Code), separate session in Plan mode | claude-opus-5-5 (Opus 5.5) | read-only risk review (Task 4) | none — "do not modify files" (only its own plan file in `~/.claude/plans/`, outside the repository) |
| Claude Code (VS Code), main session | claude-opus-5-5 (Opus 5.5) | copying the Week 12 app into `project/`, running the checks, drafting `project/README.md`, `project/AGENTS.md`, the report tables and §9/§11, and verifying the review's findings with probes | `project/README.md`, `project/AGENTS.md`, `report.md`, `AI_USAGE.md`, `submission.yml` (the copy in `project/` was brought in unchanged by `git archive`) |
| Claude Code (VS Code), main session | claude-opus-5-5 (Opus 5.5) | the two mitigations: failing tests first, then the fixes (Task 7) | `project/src/agents.test.ts` (new), `project/AGENTS.md`, `project/src/explain.ts`, `project/src/explain.test.ts` |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes
<!-- Name anything you accepted without reading. -->
Each step stopped before its commit; I made every commit myself after reading `git diff`.

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
I pasted it: the review prompt told the assistant to read `sis-05/project/AGENTS.md` first, because
Claude Code loads `CLAUDE.md` automatically but I am not sure it loads `AGENTS.md` in a sub-folder.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** yes
<!-- The assistant drafted tables with the evidence; I reviewed the labels, scores and decisions,
     and wrote §10 myself without the assistant. -->

**Every output in report.md was pasted from a real run, unedited:** yes
<!-- The long failing run in §8.1 is shortened after the summary lines, and the omission is marked in the block. -->

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: Abylaikhan
Date: 6 December 2026

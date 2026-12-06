# SIS #05 — Report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus — Room A-101 Availability Checker: tells a student whether a fictional room is free for a start time and a duration, without changing any booking |
| Language and stack | TypeScript, React 18, Vite 5, Tailwind CSS, Vitest 3, ESLint 9 (Node 22.14.0, npm) |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus: my own Week 12 version (`week-12/app` on branch `week-12`, commit `ab0fd48`), copied unchanged; everything in this SIS is new work on the code as it is now |
| Baseline commit — the project brought in unchanged (§3 of the README) | `90bfd72` |
| Assistant (tool) | Claude Code (VS Code extension) |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5) |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | my computer: Windows 11, Git Bash, Node 22.14.0, npm |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/index.html` loads `project/src/main.tsx`, which renders `App` from `project/src/App.tsx` (the page) |
| Modules | `src/contract.ts` fixed data B1/B2 (frozen), types, six reason codes, `toMinutes`/`formatMinutes`; `src/validation.ts` rules 1-3; `src/availability.ts` rules 4-6 (`checkAvailability`); `src/App.tsx` UI only; `src/booking.ts` older Week 10 start/end rule engine (not used by the page); `src/explain.ts` older Week 11 explanation feature with a mock adapter (not used by the page) |
| Dependencies (and where they are declared) | `project/package.json`: runtime `react`, `react-dom`, `lucide-react`; dev `vite`, `vitest`, `typescript`, `eslint` + plugins, `tailwindcss`, `postcss`, `autoprefixer`; exact versions locked in `project/package-lock.json` (caret ranges in package.json) |
| Tests | `src/availability.test.ts` (29 tests, T1-T8 and edges), `src/booking.test.ts` (24), `src/explain.test.ts` (13); Vitest, run by `npm test`; no UI/component test |
| Build / run scripts | `package.json` scripts: `dev` (vite), `build` (vite build), `lint` (eslint .), `typecheck` (tsc --noEmit -p tsconfig.app.json), `test` (vitest run), `preview`; config in `vite.config.ts`, `eslint.config.js`, `tsconfig*.json` |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `npm test` | test | yes | pass | 3 files, 66 tests passed (output in 2.3) |
| `npm run lint` | lint | yes | pass | `eslint .`, no output = no problems |
| `npm run typecheck` | type | yes | pass | `tsc --noEmit -p tsconfig.app.json`, no errors |
| `npm run build` | build | yes | pass | `✓ built`, 152.39 kB JS; warning "caniuse-lite is outdated" |
| `npm audit` | test | yes | fail | 24 vulnerabilities (2 low, 7 moderate, 12 high, 3 critical), all in dev dependencies; `npm audit --omit=dev`: found 0 vulnerabilities |
| `npm run dev` | run | yes | not run | long-running local server; the build above is the check that the app compiles |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

Run on a clean export of commit `90bfd72` (`git archive 90bfd72 sis-05/project`, then `npm ci`, `NO_COLOR=1`):

```text
> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.4 C:/Users/LOQ/AppData/Local/Temp/claude/s/506697450746/scratchpad/baseline/sis-05/project

 ✓ src/booking.test.ts (24 tests) 19ms
 ✓ src/availability.test.ts (29 tests) 13ms
 ✓ src/explain.test.ts (13 tests) 113ms

 Test Files  3 passed (3)
      Tests  66 passed (66)
   Start at  15:48:27
   Duration  2.07s (transform 244ms, setup 0ms, collect 382ms, tests 144ms, environment 1ms, prepare 4.25s)


> vite-react-typescript-starter@0.0.0 lint
> eslint .


> vite-react-typescript-starter@0.0.0 typecheck
> tsc --noEmit -p tsconfig.app.json


> vite-react-typescript-starter@0.0.0 build
> vite build

vite v5.4.8 building for production...
transforming...
Browserslist: caniuse-lite is outdated. Please run:
  npx update-browserslist-db@latest
  Why you should do it regularly: https://github.com/browserslist/update-db#readme
✓ 1571 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.73 kB │ gzip:  0.40 kB
dist/assets/index-CD6K7Tg4.css   14.83 kB │ gzip:  3.05 kB
dist/assets/index-C59exVjt.js   152.39 kB │ gzip: 48.91 kB
✓ built in 12.28s
```

```text
$ npm audit | tail -4
24 vulnerabilities (2 low, 7 moderate, 12 high, 3 critical)

To address all issues, run:
  npm audit fix
$ npm audit --omit=dev | tail -2
found 0 vulnerabilities
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | The project has no README: setup and commands are written nowhere a stranger would look | `ls project/README.md` at `90bfd72` → "No such file or directory"; checker P1: "project/ needs a README at project/" | fact |
| 2 | The baseline `AGENTS.md` lets an agent "Edit any file in the project", has no ban on destructive commands, lists no lint or typecheck command, and points to `week-12/README.md §3`, which is not in `project/` | `project/AGENTS.md` at `90bfd72`, lines 9, 31-36, 40; checker P5: "no line forbids: destructive commands" | fact |
| 3 | 24 known vulnerabilities in the dev toolchain (3 critical: `cross-spawn`, `tinypool`; `esbuild <=0.24.2` behind the dev server) | `npm audit` → "24 vulnerabilities (2 low, 7 moderate, 12 high, 3 critical)"; `npm audit --omit=dev` → "found 0 vulnerabilities" | fact |
| 4 | No CI: nothing runs the tests on push | `ls .github` at the repository root and in `project/` → "No such file or directory" | fact |
| 5 | The UI (`src/App.tsx`) has no test; Vitest runs without a DOM environment | no `*.test.tsx` in `project/src`; `vite.config.ts` has no `test.environment` | fact |
| 6 | Two copies of the booking rules: `src/booking.ts` (lines 36-68) and `src/validation.ts` + `src/availability.ts`, with two `REASON_CODES` lists (`booking.ts:18-25`, `contract.ts:19-26`) | opened the three files | fact |
| 7 | The dev server could be read by another website through the `esbuild` dev-server advisory while `npm run dev` runs | only the `npm audit` line for `esbuild <=0.24.2`; not reproduced | assumption |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | The contract cases T1-T8 give the same `isAvailable`, `reasonCode` and message (e.g. 11:30 + 60 → available; 10:30 + 60 → overlap with B1) | `npm test`: `src/availability.test.ts` "README §3.5 cases T1-T8" all pass |
| AC2 | Rule order and edges hold: 120 min allowed and 121 is `too_long`; touching a booking is allowed; an end exactly at 24:00 is allowed | `npm test`: "rule order" and "edges" blocks in `src/availability.test.ts` pass |
| AC3 | A check never changes the bookings: `BOOKINGS` stays frozen with B1 and B2 | `npm test`: T8 in `src/availability.test.ts` passes |
| AC4 | Malformed or hostile input (`abc`, `-5`, `1e2`, `<img …>`) is `invalid_time` with a plain-text message; no HTML rendering | `npm test`: "hostile and malformed durations" pass; `grep -rn dangerouslySetInnerHTML project/src` finds nothing |
| AC5 | The project installs, lints, type-checks and builds from a clean copy | `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build` all exit 0 |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | improved: the Week 12 file had no Setup, Coding conventions or Forbidden-actions headings, no ban on destructive commands, and listed no lint/typecheck commands |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | not sure, I pasted it: Claude Code loads `CLAUDE.md` automatically but not necessarily `AGENTS.md` in a sub-folder, so I gave the file path and asked it to read `project/AGENTS.md` before the review (§5.1) |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` |
| Architecture | `## Architecture` |
| Setup | `## Setup` |
| Safe commands | `## Safe commands` (`npm ci`, `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run dev`: all exist in `package.json`) |
| Coding conventions | `## Coding conventions` |
| Test expectations | `## Test expectations` |
| Forbidden actions | `## Forbidden actions` (secrets, deployment, destructive commands, unreviewed dependency changes, no push/merge) |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->

**Duplicated conditionals: the booking rules exist twice.** `src/booking.ts` lines 36-67
(`findViolations`) implements invalid interval, past time, the 120-minute limit, blocked room and
overlap for the Week 10 start/end contract. `src/validation.ts` lines 36-60 (`validateRequest`) and
`src/availability.ts` lines 7-33 (`checkAvailability`) implement the same rules again for the Week 12
start/duration contract, which is the only one the page (`src/App.tsx` line 6) uses. The reason codes
are also listed twice (`booking.ts:18-25`, `contract.ts:19-26`), the 120-minute limit is two constants
(`MAX_BOOKING_MINUTES`, `MAX_DURATION_MINUTES`), and `src/explain.ts` line 8 imports its codes from the
old `booking.ts`. A rule change (say, a 90-minute limit) has to be made in two engines, and each test
suite only checks its own engine, so the two can drift apart with every test still green.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->

**Strategy.** Put an `AvailabilityPolicy` interface in front of the rules, with two strategies:
`StartEndPolicy` (wrapping `booking.ts`) and `StartDurationPolicy` (wrapping `validation.ts` +
`availability.ts`), and let the caller pick one. I also looked at **Adapter**: an adapter from the
Week 12 `CheckResult` to the Week 11 `ExplainInput`, so `explain.ts` could depend on `contract.ts`
instead of `booking.ts`. Strategy fits when several interchangeable algorithms are really chosen at
run time; Adapter fits when two existing interfaces must talk to each other.

### 4.3 My decision, before and after

**Decision:** not warranted

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->

Neither pattern removes the duplication. The page selects exactly one contract and nothing chooses
between policies at run time, so a Strategy would keep both rule copies alive and add an interface
and two wrapper classes on top: the code would get longer, and a rule change would still need two
edits. An Adapter only matters if `explain.ts` is wired to the page again, which nobody has asked for;
today it would be an adapter with no caller. The real fix for this problem is not a pattern but a
deletion: retire `booking.ts`, point `explain.ts` at `contract.ts`, and drop the duplicate constants,
once the Week 10/11 tests are no longer needed as a regression record. That is a scope decision for
the owner, so I record it as a risk (§6, R3) instead of making it inside this task. No source file
changed in this step; only `README.md` and `AGENTS.md` were written.

```text
Before = after (no refactoring):
  App.tsx ──> availability.ts ──> validation.ts ──> contract.ts     (Week 12, used by the page)
  explain.ts ──> booking.ts                                         (Week 10/11, tests only)

Strategy (rejected):
  App.tsx ──> AvailabilityPolicy ──┬─> StartDurationPolicy ──> availability.ts / validation.ts
                                   └─> StartEndPolicy      ──> booking.ts       (never selected)
  = +1 interface, +2 wrappers, still 2 rule copies
```

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.4 C:/Users/LOQ/Desktop/SWE/se-practice/sis-05/project

 ✓ src/booking.test.ts (24 tests) 19ms
 ✓ src/availability.test.ts (29 tests) 12ms
 ✓ src/explain.test.ts (13 tests) 116ms

 Test Files  3 passed (3)
      Tests  66 passed (66)
   Start at  15:49:21
   Duration  2.14s (transform 247ms, setup 0ms, collect 356ms, tests 146ms, environment 1ms, prepare 4.57s)


> vite-react-typescript-starter@0.0.0 lint
> eslint .


> vite-react-typescript-starter@0.0.0 typecheck
> tsc --noEmit -p tsconfig.app.json

dist/assets/index-CD6K7Tg4.css   14.83 kB │ gzip:  3.05 kB
dist/assets/index-C59exVjt.js   152.39 kB │ gzip: 48.91 kB
✓ built in 10.09s
```

AC1-AC4 hold (the same 66 tests pass, including T1-T8, rule order, edges and the hostile inputs);
AC5 holds (lint, typecheck and build exit 0).

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

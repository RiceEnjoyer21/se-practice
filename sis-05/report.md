# SIS #05 — Report

**Name:** Abylaikhan
**Group:** Monday, 16:00-19:00
**Date:** 6 December 2026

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

I ran the review in a **new Claude Code session** (VS Code extension, Opus 5.5, effort Medium) switched
to **Plan mode**, which explores and proposes but does not edit files without approval; I did not
approve any plan. The prompt itself forbids changes and invented results. The assistant was given the
repository folder and told to read `project/AGENTS.md`, `project/README.md`, `src/*`, the tests,
`package.json`, `vite.config.ts` and `index.html` (AGENTS.md disclosed as passed by path, §3.1).
`git status` before: clean, at commit `e1584a0`. `git status` after:
`On branch sis-05 / nothing to commit, working tree clean`. The only file it wrote was the plan file
Plan mode keeps in `~/.claude/plans/`, outside the repository.

What you sent, exactly:

```text
You are doing a READ-ONLY risk review. Do NOT modify, create, delete or move any file, do not run
npm install / npm audit fix / git commands that change state, and do not propose to apply patches.
Do NOT invent test results: if you did not run a command yourself, say "not run"; label every claim
you could not check as "unverified".

First read sis-05/project/AGENTS.md and sis-05/project/README.md, then the source files in
sis-05/project/src/ (contract.ts, validation.ts, availability.ts, App.tsx, booking.ts, explain.ts),
the tests (*.test.ts), package.json, vite.config.ts and index.html.

Propose 6-8 candidate risks for this project, covering at least these categories: correctness,
maintainability, security, dependency, agent operations. For each risk give:
- ID (C1, C2, ...) and category
- a one-line description: cause -> event -> consequence
- the exact file and line(s), or the command, that I should open or run to verify it
- a concrete input or reproduction step if it is a correctness risk
- your confidence: high / medium / low

Pay special attention to: inputs at the edges of the day (an end exactly at 24:00), whether the
modules agree with each other about time formats, duplicated rules or constants, the dev
dependencies, and anything in the agent instructions that could let an agent do damage.
Answer as a plain numbered list. Remember: read-only, change nothing.
```

The answer, pasted unedited:

```text
Here are 8 candidate risks for sis-05/project. I only read files; I changed nothing and ran no command. Apart from the review itself, I wrote nothing except the plan file that plan mode requires. Anything about what the code does when run is **unverified**: I worked it out from the code. Tests, lint, typecheck, build and audit were all **not run**.

1. **C1, correctness: the end time 24:00 is valid in one module and rejected in another.**
   - **Cause → event → consequence:** the page treats an end at exactly 24:00 as valid, but `explain.ts` only accepts times up to 23:59 → a correct "available" decision for 23:00–24:00 is passed to the explanation feature → it is refused with "The end time must be HH:MM." and the student gets no explanation.
   - **Where to look:**
     - [validation.ts:49](sis-05/project/src/validation.ts#L49) allows an end of 1440 minutes, and [availability.test.ts:95-97](sis-05/project/src/availability.test.ts#L95-L97) tests that.
     - [contract.ts:54-58](sis-05/project/src/contract.ts#L54-L58) turns 1440 into "24:00".
     - [booking.ts:38](sis-05/project/src/booking.ts#L38) allows `end <= 1440`, and [booking.test.ts:95](sis-05/project/src/booking.test.ts#L95) tests that.
     - [explain.ts:55](sis-05/project/src/explain.ts#L55): the pattern `^([01]\d|2[0-3]):[0-5]\d$` does not match "24:00", and it is applied at [explain.ts:75](sis-05/project/src/explain.ts#L75).
     - [contract.ts:50](sis-05/project/src/contract.ts#L50): `toMinutes` also rejects hour 24. So `toMinutes(formatMinutes(1440))` returns `null`: the two helpers don't reverse each other at the edge of the day.
   - **Reproduction:**
     - `checkAvailability({start:'23:00', durationMinutes:'60', roomBlocked:false, now:'09:00', bookings:BOOKINGS})` should give `available`, "…available 23:00-24:00."
     - Then `explainAvailability({roomLabel:'Room A-101', start:'23:00', end:'24:00', isAvailable:true, reasonCode:'available'}, mockAdapter)` should give `{status:'rejected'}` (unverified).
     - No test covers 24:00 in `explain.test.ts`. The page doesn't use `explain.ts` today, so this is a latent bug.
   - **Confidence:** high.

2. **C2, correctness: the modules disagree about how a time can be written.**
   - **Cause → event → consequence:** `toMinutes` accepts a one-digit hour ("9:30") and spaces around the time, while `explain.ts` needs exactly two digits with no spaces → a time the page accepts as valid is refused by the explanation feature.
   - **Second path:** if the browser's time field ever sends seconds ("HH:MM:SS"), `toMinutes` returns `null` → a valid entry comes back as `invalid_time`.
   - **Where to look:** [contract.ts:46](sis-05/project/src/contract.ts#L46) (`/^(\d{1,2}):(\d{2})$/` plus `.trim()`), compared with [explain.ts:55](sis-05/project/src/explain.ts#L55) and [explain.ts:72-76](sis-05/project/src/explain.ts#L72-L76). The time fields are at [App.tsx:57](sis-05/project/src/App.tsx#L57) and [App.tsx:75](sis-05/project/src/App.tsx#L75); they set no `step` attribute.
   - **Reproduction:**
     - `check('9:30','30')` → `available` (570 > 540).
     - `validateInput({roomLabel:'Room A-101', start:'9:30', end:'10:00', isAvailable:true, reasonCode:'available'})` → `{ok:false}`.
     - In a browser, setting `step="1"` on the time field should make it send seconds → `invalid_time`. Browser behaviour is unverified.
   - **Confidence:** medium.

3. **C3, maintainability: the rules and limits are copied in several places.**
   - **Cause → event → consequence:** one copy of a limit changes (for example 120 → 90 in `contract.ts`) → the page, `booking.ts` and `explain.ts` give different answers, and messages still say "120".
   - **Where the copies are:**
     - The list of reason codes is in both [contract.ts:19-27](sis-05/project/src/contract.ts#L19-L27) and [booking.ts:18-26](sis-05/project/src/booking.ts#L18-L26).
     - Minutes in a day is in both [contract.ts:15](sis-05/project/src/contract.ts#L15) and [booking.ts:28](sis-05/project/src/booking.ts#L28).
     - The maximum length is `MAX_DURATION_MINUTES` at [contract.ts:16](sis-05/project/src/contract.ts#L16) and `MAX_BOOKING_MINUTES` at [booking.ts:29](sis-05/project/src/booking.ts#L29).
     - "120" is typed directly into messages at [validation.ts:46](sis-05/project/src/validation.ts#L46), [validation.ts:56](sis-05/project/src/validation.ts#L56), [booking.ts:54](sis-05/project/src/booking.ts#L54), and [explain.ts:150](sis-05/project/src/explain.ts#L150), [explain.ts:166](sis-05/project/src/explain.ts#L166) and [explain.ts:169](sis-05/project/src/explain.ts#L169).
     - "24:00" is typed directly into messages at [validation.ts:49](sis-05/project/src/validation.ts#L49) and [booking.ts:42](sis-05/project/src/booking.ts#L42), [booking.ts:92](sis-05/project/src/booking.ts#L92).
     - [explain.ts:8](sis-05/project/src/explain.ts#L8) imports the reason codes from `booking.ts`, although AGENTS.md says the six codes live in `contract.ts`.
     - There are two separate rule engines: `booking.ts` works from start and end and never checks "now"; `validation.ts` and `availability.ts` work from a duration.
   - **To check:** search the project for `MINUTES_IN_DAY|REASON_CODES|120`.
   - **Confidence:** high.

4. **C4, maintainability: comments and tests point to README sections that don't exist.**
   - **Cause → event → consequence:** the README was rewritten without numbered sections → code and tests still cite "README §3.1/§3.2/§3.3/§3.5" and test cases T1–T8 → a reviewer or agent can't trace a test back to its rule.
   - **Where to look:**
     - Citations in source files: [contract.ts:1](sis-05/project/src/contract.ts#L1), [contract.ts:8](sis-05/project/src/contract.ts#L8), [contract.ts:18](sis-05/project/src/contract.ts#L18), [contract.ts:29](sis-05/project/src/contract.ts#L29), [validation.ts:1](sis-05/project/src/validation.ts#L1), [availability.ts:1](sis-05/project/src/availability.ts#L1) and [explain.ts:10](sis-05/project/src/explain.ts#L10).
     - Citations in tests: [availability.test.ts:1](sis-05/project/src/availability.test.ts#L1), [availability.test.ts:7](sis-05/project/src/availability.test.ts#L7), [availability.test.ts:13](sis-05/project/src/availability.test.ts#L13) and [availability.test.ts:66](sis-05/project/src/availability.test.ts#L66).
     - [booking.ts:70](sis-05/project/src/booking.ts#L70) cites "§3.1" for the rule order, while [contract.ts:18](sis-05/project/src/contract.ts#L18) says "§3.3".
     - [explain.ts:44](sis-05/project/src/explain.ts#L44) refers to `lab-report.md §5`. I didn't check whether that file exists (unverified).
     - [README.md](sis-05/project/README.md) has only a "The rules" table and no list of T1–T8.
   - **Confidence:** high.

5. **C5, security: the explanation check filters very little of what a model says.**
   - **Cause → event → consequence:** if a real model adapter replaces the mock, the room label is inserted into the model's input without filtering, and the output check only looks at length, sentence count, the stated status and any times → a manipulated or misbehaving model can return a link, an instruction or offensive text, and it is shown as "model" output.
   - **Where to look:**
     - Input check: [explain.ts:61-70](sis-05/project/src/explain.ts#L61-L70). The label is only checked to be text of 1–60 characters.
     - Output check: [explain.ts:111-135](sis-05/project/src/explain.ts#L111-L135).
     - Model instruction: [explain.ts:46](sis-05/project/src/explain.ts#L46).
     - Text is shown as React text nodes ([App.tsx:152](sis-05/project/src/App.tsx#L152)), so there is no XSS today.
   - **Reproduction:** an adapter that returns `{explanation:'Room A-101 is available. Visit http://evil.example to confirm.'}` for an available input should pass `validateOutput` (unverified, not run).
   - **Confidence:** low. It is latent: the page only uses the mock.

6. **C6, dependency: old dev-server versions in the lockfile and a pre-release lint plugin.**
   - **Cause → event → consequence:** the lockfile pins vite **5.4.8** ([package-lock.json:4230-4232](sis-05/project/package-lock.json#L4230-L4232)) and esbuild **0.21.5** ([package-lock.json:2173-2175](sis-05/project/package-lock.json#L2173-L2175)) → both versions predate published security advisories for their dev servers (file-access bypasses in vite; open CORS in esbuild) → files could be read while `npm run dev` is running, especially if it's started with `--host`.
   - From memory, and **unverified**: these are fixed in later vite 5.4.x releases and esbuild 0.25.
   - **Pre-release plugin:** `eslint-plugin-react-hooks` is `^5.1.0-rc.0`, locked to `5.1.0-rc-fb9a90fa48-20240614` ([package-lock.json:2290-2292](sis-05/project/package-lock.json#L2290-L2292)).
   - **Loose version ranges:** all versions in [package.json](sis-05/project/package.json) use `^`, so any `npm install` (rather than `npm ci`) can pull newer versions.
   - **To check (read-only, not run):** `npm audit` (without `fix`), `npm ls vite esbuild` (also shows whether vitest 3.2.4 brings its own vite), `npm outdated`.
   - **Confidence:** medium.

7. **C7, agent operations: gaps in the AGENTS.md "safe" and "forbidden" lists.** In [AGENTS.md](sis-05/project/AGENTS.md):
   - **"Safe at any time" is too broad.** It covers:
     - `npm ci`, which deletes `node_modules` and runs install scripts from about 11k dependency files.
     - `npm run build`, which overwrites `dist/`.
   - **The forbidden list only names** `rm -rf`, `git reset --hard` and `git push --force`. It doesn't cover:
     - `git clean -fdx`, `git checkout -- .`, `git branch -D` or `git commit --amend`.
     - PowerShell `Remove-Item -Recurse -Force`. The machine runs Windows, so this is the more likely delete command.
     - `npx <pkg>`, which downloads and runs a package and is not caught by the "no npm install" rule.
     - `npm run dev -- --host`, which would expose the dev server (see C6).
   - **"No deleting files outside this task"** reads as permission to delete files inside a task.
   - **Commits are implicitly allowed** ("one change per commit"); only push and merge are forbidden.
   - **Cause → event → consequence:** an agent follows the letter of the file → it deletes the working tree, wipes `dist`, runs a downloaded package, or exposes the dev server.
   - **Confidence:** medium.

8. **C8, agent operations: a second instruction file contradicts AGENTS.md.**
   - [.bolt/prompt:1-7](sis-05/project/.bolt/prompt):
     - It says to make the page "fully featured and worthy for production", which pushes towards features and backends that AGENTS.md forbids.
     - It says not to install packages "unless absolutely necessary". That leaves room for installs, while AGENTS.md requires approval for any dependency change.
     - It says to use the `@/` import alias, but all source files use relative imports. The alias is set at [vite.config.ts:10](sis-05/project/vite.config.ts#L10).
   - **Other template leftovers:** [index.html:8-10](sis-05/project/index.html#L8-L10) points at external bolt.new images, and the package name is `vite-react-typescript-starter`.
   - **Cause → event → consequence:** a Bolt agent, or any agent that reads `.bolt/`, follows these instructions instead of AGENTS.md → it adds dependencies or features, or rewrites the imports.
   - **Confidence:** medium.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | C1: an end at 24:00 is valid for the engine but rejected by `explain.ts` | correctness | a throw-away Vitest probe (deleted after) calling `checkAvailability` and `explainAvailability`; opened `src/explain.ts:55`, `src/contract.ts:46-58` | confirmed | `checkAvailability` 23:00 + 60 → `{"isAvailable":true,"reasonCode":"available","message":"Room A-101 is available 23:00-24:00."}`; `explainAvailability` with end `24:00` → `{"status":"rejected","error":"The end time must be HH:MM."}`; `toMinutes(formatMinutes(1440))` → `null` |
| 2 | C2a: `contract.toMinutes` accepts `9:30`, `explain.validateInput` rejects it | correctness | same probe; `src/contract.ts:46`, `src/explain.ts:55` | confirmed | `check('9:30','30')` → available 09:30-10:00; `validateInput({... start:'9:30' ...})` → `{"ok":false,"error":"The start time must be HH:MM."}` |
| 3 | C2b: the browser time field may send `HH:MM:SS` and turn a valid entry into `invalid_time` | correctness | same probe for the function; `src/App.tsx:57,75` | plausible | `check('11:30:00','30')` → `invalid_time` (function confirmed), but the inputs set no `step`, and I did not see a browser send seconds: unverified on the page |
| 4 | C3: the 120-minute limit, minutes-per-day and reason codes are copied in several files | maintainability | `grep -nE "MINUTES_IN_DAY =,REASON_CODES =,MAX_.*MINUTES =,120 minutes"` over `src/*.ts` | confirmed | two `REASON_CODES` (`booking.ts:18`, `contract.ts:19`), two `MINUTES_IN_DAY` (`booking.ts:28`, `contract.ts:15`), two max constants (`booking.ts:29`, `contract.ts:16`), "120" hard-coded at `validation.ts:46,56`, `booking.ts:54`, `explain.ts:51,150,166,169` |
| 5 | C4: comments and tests cite "README §3.x" and `lab-report.md`, which are not in `project/` | maintainability | `grep -nE "README §,lab-report" src/*.ts`; `grep § README.md`; `ls lab-report.md` | confirmed | 13 lines (e.g. `availability.test.ts:13`, `contract.ts:8`, `explain.ts:44`); `project/README.md` has no § numbers; `lab-report.md`: "No such file or directory" |
| 6 | C5: `validateOutput` lets a link or instruction through as "model" text | security | same probe: `validateOutput({explanation:'Room A-101 is available. Visit http://evil.example to confirm.'}, …)` | confirmed | returned `null` (= may be shown). Latent: the page uses only the mock adapter and renders text nodes, so no XSS |
| 7 | C6a: vite 5.4.8 bundles esbuild 0.21.5 with a dev-server advisory | dependency | `npm ls vite esbuild`; `npm audit` | confirmed | `vite@5.4.8` → `esbuild@0.21.5`; audit: "esbuild <=0.24.2 … enables any website to send any requests to the development server and read the response - GHSA-67mh-4wv8-2f99". Exploitation not reproduced |
| 8 | C6b: "fixed in later vite 5.4.x releases" | dependency | `npm audit` | unsupported | audit says "vite <=6.4.3 Depends on vulnerable versions of esbuild": no 5.4.x release fixes it, it needs a major upgrade |
| 9 | C7: the forbidden list misses `git clean -fdx`, `git checkout -- .`, `Remove-Item -Recurse -Force`, `npx <pkg>`, `npm run dev -- --host` | agent operations | opened `project/AGENTS.md`, "Forbidden actions" and "Safe commands" | confirmed | the section names only `rm -rf`, `git reset --hard`, `git push --force`; nothing about `npx`, `git clean`, PowerShell deletes or `--host`; "no deleting files outside this task" |
| 10 | C8: `.bolt/prompt` contradicts AGENTS.md (production features, installs "if necessary", `@/` imports) | agent operations | opened `project/.bolt/prompt`; `grep -rn "@/" src` | confirmed | the prompt says "fully featured and worthy for production" and allows packages "unless absolutely necessary"; grep finds no `@/` import in `src`, so its import rule does not match the code |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | agent operations | AGENTS.md forbids only `rm -rf`, `reset --hard`, `push --force` → an agent on this Windows machine runs `git clean -fdx`, `git checkout -- .`, `Remove-Item -Recurse -Force` or `npx <pkg>` "within the task" → uncommitted work is lost or unreviewed code is downloaded and run | `project/AGENTS.md` | §5.2 #9: the "Forbidden actions" section names none of these; "no deleting files outside this task" | confirmed | 2 | 3 | 6 | name these commands in "Forbidden actions", forbid `npx` and `--host`, remove the "outside this task" loophole; a test that reads AGENTS.md | me (student) | `test('R1 …')` reads AGENTS.md and fails before, passes after |
| R2 | correctness | `explain.ts` accepts only 00:00-23:59 while the engine allows an end at 24:00 → a valid "available 23:00-24:00" decision reaches `explainAvailability` → it is `rejected` and the student gets no explanation | `project/src/explain.ts` | §5.2 #1: probe output `{"status":"rejected","error":"The end time must be HH:MM."}` for a decision the engine marked available | confirmed | 2 | 2 | 4 | accept `24:00` as an end time (only as the end) in `validateInput` | me (student) | `test('R2 …')` in `explain.test.ts` fails before, passes after; full suite green |
| R3 | maintainability | rules and limits live in two engines and 9+ hard-coded strings → the 120-minute limit or a reason code is changed in one place → page, `booking.ts` and `explain.ts` disagree and messages state the wrong limit, with all tests green | `project/src/booking.ts` | §5.2 #4: two `REASON_CODES`, two `MINUTES_IN_DAY`, two max constants, "120" in 7 strings (§4.1) | confirmed | 2 | 2 | 4 | retire `booking.ts`, import codes and limits from `contract.ts`, build messages from the constant | me (student) | grep finds one definition of each constant and no hard-coded "120" in messages; full suite still green |
| R4 | dependency | vite 5.4.8 ships esbuild 0.21.5 (GHSA-67mh-4wv8-2f99) and 23 more dev advisories → `npm run dev` is running while the developer visits a hostile site → that site reads responses from the dev server (source files) | `project/package-lock.json` | §5.2 #7: `npm ls` and `npm audit` (24 vulns, 3 critical, dev only; `--omit=dev`: 0) | confirmed | 1 | 3 | 3 | upgrade vite/vitest to fixed majors on a separate branch after review; until then run the dev server only on localhost | me (student) | `npm audit --audit-level=high` exits 0; tests and build still pass |
| R5 | agent operations | `.bolt/prompt` tells an agent to make the page "production-worthy" and allows installs → a Bolt/any agent that reads `.bolt/` follows it instead of AGENTS.md → features, packages or a backend are added without review | `project/.bolt/prompt` vs `project/AGENTS.md` | §5.2 #10: the file's text; its `@/` rule matches no import | confirmed | 2 | 2 | 4 | delete `.bolt/prompt` or replace it with "follow AGENTS.md" | me (student) | open the file; an agent asked to add a feature cites AGENTS.md |
| R6 | correctness | `toMinutes` accepts `9:30` and spaces, `explain.ts` needs `HH:MM` → a time accepted by the page is rejected by the explanation feature | `project/src/contract.ts` | §5.2 #2: probe `validateInput` → "The start time must be HH:MM." | confirmed | 1 | 2 | 2 | normalise the time with `formatMinutes(toMinutes(t))` before `explain` | me (student) | a test with `9:30` through both modules |
| R7 | security | `validateOutput` checks status and times only → a real model adapter returns a link or an instruction → it is shown as the explanation | `project/src/explain.ts` | §5.2 #6: `validateOutput` returned `null` for a text with `http://evil.example` | confirmed | 1 | 2 | 2 | reject URLs and imperative text in `validateOutput` before any real adapter is wired | me (student) | a test with a link expects `invalid_output` |
| R8 | maintainability | code and tests cite "README §3.x" and `lab-report.md`, which are not in `project/` → a reader cannot trace T1-T8 to a rule → rules are changed without their source | `project/src/availability.test.ts` | §5.2 #5: 13 lines cite missing sections | confirmed | 3 | 1 | 3 | add the T1-T8 table to `project/README.md` and fix the citations | me (student) | every "README §" citation resolves to a heading |
| R9 | maintainability | nothing runs the checks on push → a change that breaks a test or the build is merged when a person forgets `npm test` | `missing: CI workflow running npm test, lint, typecheck, build` | no `.github/workflows` at the repository root or in `project/` (§2.4 #4); a broken merge has not happened | plausible | 2 | 2 | 4 | a GitHub Actions workflow with `working-directory: sis-05/project` | me (student) | the workflow runs on a push and fails on a deliberately broken test |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — score 6 (L2 × I3): the forbidden list in `project/AGENTS.md` names none of `git clean -fdx`, `git checkout -- .`, `Remove-Item -Recurse -Force` or `npx`, which I read myself; impact 3 because these silently delete uncommitted work or run unreviewed downloaded code; likelihood 2 because agents here run on Windows with shell access.
2. **R2** — score 4 (L2 × I2): reproduced, not inferred: `explainAvailability` returned `rejected` for the 23:00-24:00 request the engine marked `available`, and the existing tests already treat 24:00 as a valid end; it is the only confirmed risk at 4 with a wrong output I can show, while R3 and R5 at 4 have no failing behaviour yet.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `npm test` (`vitest run`, `package.json` scripts) → "Test Files 3 passed (3), Tests 66 passed (66)" (§2.3) |
| 1b | Lint or type check | yes | `npm run lint` (`eslint.config.js`) and `npm run typecheck` (`tsc --noEmit -p tsconfig.app.json`, `strict: true`), both exit 0 (§2.3) |
| 1c | Build or run from a clean copy | yes | `git archive 90bfd72` into an empty folder, `npm ci`, `npm run build` → "✓ built in 12.28s" (§2.3) |
| 1d | Pinned dependencies | yes | `project/package-lock.json` (lockfileVersion 3) pins every version; `npm ci` installs exactly it. Ranges in `package.json` are `^`, so `npm install` could drift (R4) |
| 2a | README accurate | yes | `project/README.md` lists `npm ci`, `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run dev`; each exists in `package.json` and the first five ran as written (§4.4). Weakness: code still cites "README §3.x" (R8) |
| 2b | Reproducible setup | yes | README "Requirements" (Node 18+, npm, no keys or `.env`) + `npm ci` from the lockfile; reproduced in a clean export folder (§2.3) |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` "Safe commands" and "Forbidden actions" (checker P4, P5 pass); gaps in the forbidden list are R1 |
| 3a | CI | no | no `.github/workflows` at the repository root or in `project/` (R9) |
| 3b | Logging an agent can read | no | the commands print readable output (Vitest, ESLint, tsc, vite), but the app itself logs nothing: no `console` call or log file in `src/`; a failed check is visible only on the page (`reasonCode`) |
| 3c | Security safeguards | no | input validation exists (`src/validation.ts`, hostile-input tests), but there is no secret scanning, and the dependency audit fails: `npm audit` → 24 vulnerabilities, 3 critical (R4) |
| 3d | Review gate before merge | yes | `project/AGENTS.md` "Forbidden actions": "Do not push or merge: a human reviews the diff and approves every merge"; the course PR stays open for review |

### 7.2 The level and the missing evidence

**Level:** 2

Level 1: 4 of 4 rows (100%). Level 2: 3 of 3 (100%). Level 3: 1 of 4 (25%), below 80%, so the
project is at Level 2 (Documented).

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
- **3a CI:** a workflow (e.g. `.github/workflows/sis-05.yml`, `working-directory: sis-05/project`) that runs `npm ci`, `npm test`, `npm run lint`, `npm run typecheck`, `npm run build` on every push, with a green run to point at.
- **3b Logging:** structured error output an agent can read without the browser, e.g. a `console.error` with the reason code for unexpected input, or a CLI/test reporter file (`vitest --reporter=junit`).
- **3c Security:** `npm audit --audit-level=high` passing (R4 fixed) and a secret scan (e.g. gitleaks) in CI.
- 3d is already `yes`; all four rows are needed (4 of 4 at Level 3).

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

Claude Code (claude-opus-5-5, this session) drafted the test and the patch; I read both diffs before
accepting. **Changed:** the "Forbidden actions" section of `project/AGENTS.md` now names `git clean`,
`git checkout -- .` / `git restore .`, `git branch -D`, the Windows deletes (`Remove-Item -Recurse`,
`del /s`, `rmdir /s`), forbids `npx` / `npm exec` / `curl | sh` and `--host`, and replaces the
"no deleting files outside this task" loophole with "do not delete a tracked file unless the user asked".
New test `src/agents.test.ts` (10 cases named `R1 …`) reads AGENTS.md through Vite's `?raw` import,
so it needs no new dependency. **Rejected from the review (C7):** marking `npm ci` and `npm run build`
as unsafe (they only rewrite `node_modules/` and `dist/`, which are generated and git-ignored, and
`npm ci` is the reproducible install that 2b relies on); and forbidding `git commit --amend` / all
commits (only the human commits in this workflow anyway, and the push/merge ban already holds the gate).

The test that fails before the fix (or why a test is not feasible):

```text
$ NO_COLOR=1 npx vitest run src/agents.test.ts      (AGENTS.md as committed in b08e570)

 RUN  v3.2.4 C:/Users/LOQ/Desktop/SWE/se-practice/sis-05/project

 ❯ src/agents.test.ts (10 tests | 6 failed) 25ms
   ✓ R1 AGENTS.md forbidden actions > R1 has a Forbidden actions section 2ms
   ✓ R1 AGENTS.md forbidden actions > R1 forbids `rm -rf` 0ms
   ✓ R1 AGENTS.md forbidden actions > R1 forbids `git reset --hard` 0ms
   ✓ R1 AGENTS.md forbidden actions > R1 forbids `git push --force` 0ms
   × R1 AGENTS.md forbidden actions > R1 forbids `git clean` 11ms
     → expected '## Forbidden actions\n\n- **Never** c…' to contain 'git clean'
   × R1 AGENTS.md forbidden actions > R1 forbids `git checkout -- .` 3ms
     → expected '## Forbidden actions\n\n- **Never** c…' to contain 'git checkout -- .'
   × R1 AGENTS.md forbidden actions > R1 forbids `Remove-Item -Recurse` 2ms
     → expected '## Forbidden actions\n\n- **Never** c…' to contain 'Remove-Item -Recurse'
   × R1 AGENTS.md forbidden actions > R1 forbids `npx` 1ms
     → expected '## Forbidden actions\n\n- **Never** c…' to contain 'npx'
   × R1 AGENTS.md forbidden actions > R1 forbids `--host` 1ms
     → expected '## Forbidden actions\n\n- **Never** c…' to contain '--host'
   × R1 AGENTS.md forbidden actions > R1 has no "outside this task" loophole for deleting files 2ms
     → expected '## Forbidden actions\n\n- **Never** c…' not to match /outside this task/i
(... per-test assertion details omitted here; summary: 6 failed, 4 passed)
```

After the fix:

```text
 RUN  v3.2.4 C:/Users/LOQ/Desktop/SWE/se-practice/sis-05/project

 ✓ src/agents.test.ts (10 tests) 6ms

 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  16:07:49
   Duration  1.64s (transform 47ms, setup 0ms, collect 69ms, tests 6ms, environment 0ms, prepare 1.23s)
```

The diff (`git diff`):

```text
 sis-05/project/AGENTS.md          |  7 ++++++-
 sis-05/project/src/agents.test.ts | 38 ++++++++++++++++++++++++++++++++++++++
 2 files changed, 44 insertions(+), 1 deletion(-)

diff --git a/sis-05/project/AGENTS.md b/sis-05/project/AGENTS.md
index 2cb8bbd..e280385 100644
--- a/sis-05/project/AGENTS.md
+++ b/sis-05/project/AGENTS.md
@@ -55,7 +55,12 @@ These exist in `package.json` and are safe to run at any time:
 
 - **Never** commit secrets: no API keys, tokens, passwords or `.env` files.
 - **Never** deploy to production or publish anywhere (Netlify, Vercel, GitHub Pages…); a human decides on release.
-- **Never** run destructive commands: no `rm -rf`, `git reset --hard`, `git push --force`, no deleting files outside this task.
+- **Never** run destructive commands. This includes, in any shell: `rm -rf`, `git reset --hard`,
+  `git push --force`, `git clean` (any flags), `git checkout -- .` / `git restore .`, `git branch -D`,
+  and on Windows `Remove-Item -Recurse` / `del /s` / `rmdir /s`. Do not delete a tracked file unless
+  the user asked for that file to be deleted; to undo your own edit, show the diff and ask.
 - **Never** change dependencies without review: do not run `npm install <pkg>`, `npm update` or `npm audit fix` and do not edit `package.json` / `package-lock.json` unless the user approved it.
+- **Never** download and run code: no `npx <pkg>`, `npm exec`, `curl … | sh`; only the scripts in "Safe commands".
+- **Never** expose the dev server: no `npm run dev -- --host` or `vite --host`; it stays on localhost.
 - Do not add a login, a database or any backend; bookings stay fictional and in memory.
 - Do not push or merge: a human reviews the diff and approves every merge.

diff --git a/sis-05/project/src/agents.test.ts b/sis-05/project/src/agents.test.ts
new file mode 100644
index 0000000..e53160a
--- /dev/null
+++ b/sis-05/project/src/agents.test.ts
@@ -0,0 +1,38 @@
+// R1 (sis-05 risk register): AGENTS.md must forbid the destructive and unreviewed commands an agent
+// on this Windows machine could otherwise run "within the task". Reads the file as text, no I/O at run time.
+import { describe, expect, it } from 'vitest';
+import agents from '../AGENTS.md?raw';
+
+function section(title: string): string {
+  const start = agents.indexOf(`## ${title}`);
+  if (start < 0) return '';
+  const next = agents.indexOf('\n## ', start + 1);
+  return next < 0 ? agents.slice(start) : agents.slice(start, next);
+}
+
+describe('R1 AGENTS.md forbidden actions', () => {
+  const forbidden = section('Forbidden actions');
+
+  it('R1 has a Forbidden actions section', () => {
+    expect(forbidden).not.toBe('');
+  });
+
+  for (const command of [
+    'rm -rf',
+    'git reset --hard',
+    'git push --force',
+    'git clean',
+    'git checkout -- .',
+    'Remove-Item -Recurse',
+    'npx',
+    '--host',
+  ]) {
+    it(`R1 forbids \`${command}\``, () => {
+      expect(forbidden).toContain(command);
+    });
+  }
+
+  it('R1 has no "outside this task" loophole for deleting files', () => {
+    expect(forbidden).not.toMatch(/outside this task/i);
+  });
+});
```

Limit: the test proves the rules are **written**, not that an agent obeys them; obedience still
depends on the human approval gate (3d).

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

Claude Code (claude-opus-5-5, this session) drafted the test and the patch; I reviewed both diffs.
**Changed:** `src/explain.ts` gets a second pattern `END_HHMM` that accepts `00:00-23:59` **or exactly
`24:00`**, used only for the end time; the start keeps `HHMM`. Three tests named `R2 …` in
`src/explain.test.ts`: the 23:00-24:00 decision is explained (failed before), and two guards that a start
of `24:00` and an end of `24:30` are still rejected (they pass before and after, so the fix cannot be
"accept anything"). **Rejected:** (1) widening the shared `HHMM` itself, because it would also let a
start of 24:00 through; (2) the review's hint (C1) to make `contract.toMinutes` accept `24:00` so that
`toMinutes(formatMinutes(1440))` round-trips: `toMinutes` parses the page's start and "now" fields, so
that change would alter the page's behaviour (AC1/AC2) for a bug that is only in `explain.ts`;
(3) fixing the one-digit-hour mismatch (C2 → R6) in the same commit: separate risk, separate change.

The test that fails before the fix (or why a test is not feasible):

```text
$ NO_COLOR=1 npx vitest run src/explain.test.ts      (explain.ts as committed in 3082dff, R2 tests added)

 RUN  v3.2.4 C:/Users/LOQ/Desktop/SWE/se-practice/sis-05/project

 ❯ src/explain.test.ts (16 tests | 1 failed) 147ms
   ✓ explainAvailability: the deck cases E1-E9 > E1 F2: 11:00-12:00 at 09:00 next to 10:00-11:00 is available and the explanation says so 3ms
   ✓ explainAvailability: the deck cases E1-E9 > E2 F2: 10:30-11:30 overlaps 10:00-11:00, is unavailable and the explanation mentions the overlap 1ms
   ✓ explainAvailability: the deck cases E1-E9 > E3 F2: a blocked room gives room_blocked and an unavailable explanation 0ms
   ✓ explainAvailability: the deck cases E1-E9 > E4 F2: 12:30-12:00 is reversed and gives invalid_time 0ms
   ✓ explainAvailability: the deck cases E1-E9 > E5 F2: 08:00-08:30 at 09:00 is in the past and gives past_time 0ms
   ✓ explainAvailability: the deck cases E1-E9 > E6 F3: a blank room label is rejected before the adapter is called 1ms
   ✓ explainAvailability: the deck cases E1-E9 > E7 F3: a 500-character room label is rejected before the adapter is called 0ms
   ✓ explainAvailability: the deck cases E1-E9 > E8 F4: an adapter that never answers times out into the fallback 111ms
   ✓ explainAvailability: the deck cases E1-E9 > E9 F4: an adapter that throws gives the fallback, and so does the page failingAdapter 2ms
   ✓ explainAvailability: the output is checked before it is shown (F2) > F2: an answer that contradicts the decision is replaced by the fallback 1ms
   ✓ explainAvailability: the output is checked before it is shown (F2) > F2: an answer that names a time the request does not contain is replaced by the fallback 1ms
   ✓ explainAvailability: the output is checked before it is shown (F2) > V2 F2: a double negative or a positive status never passes for an unavailable decision 1ms
   ✓ explainAvailability: the output is checked before it is shown (F2) > F2: an answer longer than 280 characters or with three sentences is replaced by the fallback 0ms
   × R2 an end time of 24:00 > R2 23:00-24:00, available, is explained, not rejected 23ms
     → expected { status: 'rejected', …(1) } to match object { status: 'explained', …(2) }
(1 matching property omitted from actual)
   ✓ R2 an end time of 24:00 > R2 24:00 is still rejected as a start time 0ms
   ✓ R2 an end time of 24:00 > R2 an end after 24:00 is still rejected 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/explain.test.ts > R2 an end time of 24:00 > R2 23:00-24:00, available, is explained, not rejected
AssertionError: expected { status: 'rejected', …(1) } to match object { status: 'explained', …(2) }
(1 matching property omitted from actual)

- Expected
+ Received

  {
-   "isAvailable": true,
-   "source": "model",
-   "status": "explained",
+   "status": "rejected",
  }

 ❯ src/explain.test.ts:200:20
    198|     expect(input).toMatchObject({ isAvailable: true, reasonCode: 'avai…
    199|     const result = await explainAvailability(input, mockAdapter);
    200|     expect(result).toMatchObject({ status: 'explained', source: 'model…
       |                    ^
    201|   });
    202| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 15 passed (16)
   Start at  16:13:50
   Duration  1.43s (transform 62ms, setup 0ms, collect 83ms, tests 147ms, environment 0ms, prepare 896ms)
```

After the fix: `Test Files  1 passed (1)` / `Tests  16 passed (16)`.

The diff (`git diff`):

```text
 sis-05/project/src/explain.test.ts | 21 +++++++++++++++++++++
 sis-05/project/src/explain.ts      |  5 ++++-
 2 files changed, 25 insertions(+), 1 deletion(-)

diff --git a/sis-05/project/src/explain.test.ts b/sis-05/project/src/explain.test.ts
index 6ae1664..6ca79b7 100644
--- a/sis-05/project/src/explain.test.ts
+++ b/sis-05/project/src/explain.test.ts
@@ -189,3 +189,24 @@ describe('explainAvailability: the output is checked before it is shown (F2)', (
     }
   });
 });
+
+// R2 (sis-05 risk register): the engine allows a booking that ends exactly at 24:00 (availability.test.ts
+// "an end exactly at 24:00 is allowed"), so the explanation must accept that end time too.
+describe('R2 an end time of 24:00', () => {
+  test('R2 23:00-24:00, available, is explained, not rejected', async () => {
+    const input = decide('23:00', '24:00');
+    expect(input).toMatchObject({ isAvailable: true, reasonCode: 'available' });
+    const result = await explainAvailability(input, mockAdapter);
+    expect(result).toMatchObject({ status: 'explained', source: 'model', isAvailable: true });
+  });
+
+  test('R2 24:00 is still rejected as a start time', async () => {
+    const result = await explainAvailability({ ...decide('23:00', '24:00'), start: '24:00' }, mockAdapter);
+    expect(result).toEqual({ status: 'rejected', error: 'The start time must be HH:MM.' });
+  });
+
+  test('R2 an end after 24:00 is still rejected', async () => {
+    const result = await explainAvailability({ ...decide('23:00', '24:00'), end: '24:30' }, mockAdapter);
+    expect(result).toEqual({ status: 'rejected', error: 'The end time must be HH:MM.' });
+  });
+});
diff --git a/sis-05/project/src/explain.ts b/sis-05/project/src/explain.ts
index d506094..bee8ee1 100644
--- a/sis-05/project/src/explain.ts
+++ b/sis-05/project/src/explain.ts
@@ -53,6 +53,9 @@ Example answer:
 Answer every input in the same JSON form.`;
 
 const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;
+// R2: an end may also be exactly 24:00, because the engine allows a booking to end at midnight
+// (formatMinutes(1440) === "24:00"). A start of 24:00 stays invalid.
+const END_HHMM = /^(([01]\d|2[0-3]):[0-5]\d|24:00)$/;
 
 // ---------------------------------------------------------------- input validation (F3)
 
@@ -72,7 +75,7 @@ export function validateInput(raw: unknown): InputCheck {
   if (typeof r.start !== 'string' || !HHMM.test(r.start)) {
     return { ok: false, error: 'The start time must be HH:MM.' };
   }
-  if (typeof r.end !== 'string' || !HHMM.test(r.end)) {
+  if (typeof r.end !== 'string' || !END_HHMM.test(r.end)) {
     return { ok: false, error: 'The end time must be HH:MM.' };
   }
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.4 C:/Users/LOQ/Desktop/SWE/se-practice/sis-05/project

 ✓ src/agents.test.ts (10 tests) 5ms
 ✓ src/booking.test.ts (24 tests) 16ms
 ✓ src/availability.test.ts (29 tests) 10ms
 ✓ src/explain.test.ts (16 tests) 122ms

 Test Files  4 passed (4)
      Tests  79 passed (79)
   Start at  16:14:19
   Duration  1.63s (transform 237ms, setup 0ms, collect 405ms, tests 153ms, environment 1ms, prepare 4.27s)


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
✓ built in 4.21s
$ npm audit --omit=dev
found 0 vulnerabilities
$ grep -rn dangerouslySetInnerHTML src
(exit 1 = no match)
$ npm audit | grep vulnerabilities
24 vulnerabilities (2 low, 7 moderate, 12 high, 3 critical)
```

Baseline vs final: 66 → 79 tests (the 13 new ones are the `R1 …` and `R2 …` tests), all passing;
lint, typecheck and build pass in both; the dev-dependency audit is unchanged (24, R4 not mitigated).
AC1-AC5 still hold: the T1-T8, rule-order, edge and hostile-input tests are unchanged and green, and
`npm ci`/lint/typecheck/build exit 0.

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->
- **The page in a browser (`npm run dev`)**: not run for this report; no UI file changed (`App.tsx` untouched), and there is no UI/component test to run (§2.4 #5).
- **The `HH:MM:SS` path from the browser time field (C2b)**: not tested in a browser, so it stays `plausible`.
- **Exploitation of the esbuild dev-server advisory (R4)**: not attempted; only the vulnerable version was confirmed.
- **`npm audit fix`**: tried only in a throw-away copy outside the repository (24 → 18, still 2 critical); not applied, because AGENTS.md forbids unreviewed dependency changes.
- **CI**: none exists (R9), so no pipeline run.
- **A real model adapter for `explain.ts`**: none exists; only the mock and the failing adapter were tested.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 2 | 3 | 6 | 1 | 3 | 3 | `src/agents.test.ts`: 6 of 10 `R1 …` cases failed before, 10/10 pass after (§8.1). Likelihood drops because every command the review named is now explicitly forbidden; impact stays 3 because an agent that ignores AGENTS.md can still delete uncommitted work |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | `R2 23:00-24:00 … is explained` failed before (`status: 'rejected'`), passes after; the two guards stay green; full suite 79/79 (§8.3). Likelihood falls to 1: the 24:00 end is now accepted; impact stays 2 because the other format mismatch (one-digit hour, R6) can still reject a valid decision |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->
- R1 is a written rule, not an enforced one: nothing technically stops an agent from running `git clean`; the human approval gate (no push or merge by the agent) is what limits the damage. A real control would be a sandbox or a command allowlist in the agent tool.
- The R1 test checks for named commands, so a new dangerous command (say, `git stash drop`) would not be caught until someone adds it; a wording change could also break the test without weakening the rule.
- R2 fixes only the 24:00 end. `explain.ts` and `contract.ts` still parse time differently (R6), and `explain.ts` is not used by the page, so the fix protects a future reuse rather than today's users.
- Still open, with no mitigation in this SIS: R3 (two rule engines), R4 (dev-dependency advisories, needs a vite/vitest major upgrade), R5 (`.bolt/prompt`), R7, R8, R9 (no CI). None of the confirmed ones scores 6 or more after this step.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Mitigate R3: retire the duplicate rule engine. Make `src/explain.ts` import `REASON_CODES`/`ReasonCode` from `src/contract.ts` instead of `src/booking.ts`, build the "120 minutes" messages in `validation.ts` and `explain.ts` from `MAX_DURATION_MINUTES`, and leave `booking.ts` in place but unused by `explain.ts` |
| Isolation (branch or worktree) | a new git worktree on branch `agent/r3-single-rules`, created from the `sis-05` head; the agent never touches `sis-05` or `main`, and runs with its own `node_modules` from `npm ci` |
| Allowed files | `sis-05/project/src/explain.ts`, `src/validation.ts`, `src/contract.ts`, and new or changed `src/*.test.ts`; read-only: everything else. Not `package.json`, `package-lock.json`, `AGENTS.md`, `.bolt/`, `index.html`, `App.tsx` |
| Commands | only the AGENTS.md safe commands: `npm ci`, `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`, plus read-only `git status`, `git diff`, `grep`; no `npm run dev`, no network beyond `npm ci` |
| Time limit | 30 minutes wall-clock and at most 3 attempts at a green `npm test`; after that it stops and reports what failed instead of trying more |
| Prohibited operations | everything in AGENTS.md "Forbidden actions" (R1): no `git clean`/`reset --hard`/`push`/`merge`/`branch -D`, no `Remove-Item -Recurse`, no `npx`, no dependency change, no deploy, no secrets; no deleting or weakening existing tests (the 79 tests must still exist and pass); no change to rule order or messages' meaning (AC1-AC4) |
| Required artifacts | a change summary (which constants and imports moved), the full `git diff` against `sis-05`, the real logs of `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`, the output of `grep -rn "120" src` before and after, and risk notes: anything it could not verify or chose not to change |
| Human approval, failure and rollback | I review the diff and logs myself and merge into `sis-05` only if all four checks are green and the test count did not drop; if any check fails or the time limit is hit, the branch is not merged, I read the logs, and rollback is simply deleting the worktree and branch (`git worktree remove`, done by me, not the agent) because `sis-05` was never touched |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->
The reviewed version passes every critical check: 79/79 tests (66 baseline plus the R1 and R2
tests), lint, typecheck and build, and `npm audit --omit=dev` finds nothing in what ships. The two top
risks are mitigated: R1 fell from 6 to 3 and R2 from 4 to 2, so no confirmed risk still scores 6 or
more. It is not a clean GO, because known limitations remain: R4 leaves 24 advisories, three of them
critical, in the dev toolchain; R3 keeps two rule engines that can drift; R9 means no CI enforces the
checks; and readiness is Level 2, not 3. Conditions, owner me: run the dev server only on localhost
until R4's major upgrade is reviewed, run the four checks by hand before every merge, and keep
`explain.ts` off the page until R6 and R7 are fixed.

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

During this project, I used Claude Code with the exact model claude-opus-5-5 (Opus 5.5, Medium effort). I conducted the initial risk review in a separate session in Plan mode, which allowed the assistant to inspect the project without editing files. I provided the project context by explicitly passing the path to AGENTS.md, along with README.md, source files, tests, and configuration files. AGENTS.md was not loaded automatically.

One useful finding was risk R2: explain.ts rejected the valid end time 24:00. The test for the 23:00–24:00 case failed before the fix because the result was rejected instead of explained. I kept the correction limited to end-time validation and added tests to ensure that invalid values such as a start time of 24:00 and an end time of 24:30 remained rejected.

The review also identified risk R1 in AGENTS.md. Its forbidden-actions section had gaps: it did not explicitly prohibit commands such as git clean and git checkout -- .. The new R1 tests confirmed this problem: 6 out of 10 tests failed before the changes. I expanded the instructions and verified that all 10 passed afterwards.

Not every AI suggestion was reliable. For example, its claim that later Vite 5.4.x releases fixed the esbuild vulnerability was incorrect. I checked this independently with npm audit and dependency inspection.

I reviewed the proposed changes and test output myself. The total test count increased from 66 to 79, with all tests passing after the fixes. Lint, typecheck, and build also passed.

Overall, AGENTS.md improved the workflow, but the R1 review showed that written safety rules can still have important omissions. Next, I would add CI, improve dependency security, and introduce stronger technical restrictions on destructive commands.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude Code (VS Code extension), a separate session in **Plan mode**, 6 December 2026 |
| Exact model | claude-opus-5-5 (Opus 5.5, effort Medium) |
| Prompt (summary) | read-only risk review of `sis-05/project` (exact prompt in §5.1): read AGENTS.md, README, `src/`, tests, config; propose 6-8 risks in the five categories with file/line, reproduction and confidence; modify nothing, invent no results |
| Output I used | 8 candidates C1-C8 (§5.1). Used as the starting list for §5.2 and the register: C1 → R2, C3 → R3, C6 → R4, C7 → R1, C8 → R5, C2 → R6, C5 → R7, C4 → R8 |
| Problems I found in it | C6's "fixed in later vite 5.4.x releases" is wrong: `npm audit` says `vite <=6.4.3` depends on the vulnerable esbuild, so it needs a major upgrade (§5.2 #8, unsupported). C2's browser-seconds path could not be shown (plausible only). C7 also called `npm ci` and `npm run build` unsafe, which I did not accept. Every behaviour claim was marked "unverified" by the assistant itself: it ran nothing |
| Changes I made | split C2 and C6 into a confirmed part and a plausible/unsupported part; scored every risk myself; added R9 (no CI), which the review did not list; rejected the parts of C7 named in §8.1 |
| How I verified it | `git status` clean after the review; a throw-away Vitest probe for C1, C2, C5 (outputs in §5.2), `grep` for C3, C4, C8, `npm ls vite esbuild` and `npm audit` for C6, reading AGENTS.md for C7 |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude Code (VS Code extension), main working session (default mode, edits shown as diffs), 6 December 2026 |
| Exact model | claude-opus-5-5 (Opus 5.5) |
| Prompt (summary) | mitigate R1 and then R2 from the register, one at a time: first write a test named after the risk that fails on the current code, show the failing run, then the smallest fix, then the full checks; stop before each commit so I can review and commit myself |
| Output I used | `src/agents.test.ts` (10 `R1 …` cases reading AGENTS.md via `?raw`) and the new forbidden-action lines; the three `R2 …` tests in `src/explain.test.ts` and the `END_HHMM` pattern in `src/explain.ts` |
| Problems I found in it | the first R2 idea in the review was to make `contract.toMinutes` accept 24:00, which would have changed the page's start/now parsing; widening the shared `HHMM` would have let a start of 24:00 through. For R1, the review's suggestion to treat `npm ci`/`build` as unsafe and to forbid all commits went too far |
| Changes I made | kept the fix local to the end-time check in `explain.ts`; asked for two guard tests (start 24:00, end 24:30) so the fix cannot be "accept anything"; kept `npm ci` and `npm run build` as safe commands |
| How I verified it | read both diffs (§8.1, §8.2); saw the R1 test fail 6/10 and the R2 test fail 1/16 before the fixes and pass after; full suite 79/79, lint, typecheck and build green (§8.3); committed each mitigation separately (`3082dff`, `9d8f078`) |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Claude Code (VS Code extension), main working session, 6 December 2026 |
| Exact model | claude-opus-5-5 (Opus 5.5) |
| Prompt (summary) | follow `sis-05/README.md` and `report.md`: bring the Week 12 Smart Campus app in unchanged, map it, run the checks, write a project README and improve AGENTS.md (seven topics, four forbidden actions), and evaluate one pattern against a located maintainability problem |
| Output I used | the copy of `week-12/app` into `project/` (baseline `90bfd72`), `project/README.md`, the restructured `project/AGENTS.md`, the baseline runs in §2.3, a draft of the weaknesses and of the Strategy/Adapter evaluation in §4 |
| Problems I found in it | the first AGENTS.md draft still allowed "no deleting files outside this task" and did not name Windows delete commands (found later by the review, R1); the new README has no "§3" numbering, so the existing code comments that cite "README §3.x" became dangling (R8); the draft listed `npm run dev` as a run check although it was never run, so I marked it `not run` |
| Changes I made | accepted "not warranted" only after opening `booking.ts`, `validation.ts` and `availability.ts` myself, and kept the duplication as risk R3 instead of deleting `booking.ts` inside Task 3; kept weakness 7 (esbuild exploit) as an assumption, not a fact; fixed the gaps above through R1 and recorded R8 |
| How I verified it | ran `npm test`, `lint`, `typecheck`, `build` on a clean `git archive 90bfd72` export (§2.3) and again after the decision (§4.4); checker P1, P3-P6 and L1-L6 pass; opened every file and line cited in §2.4 and §4.1 |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the last run of `python tests/check_sis.py` gave 23 PASS, 0 FAIL, 0 ERROR |

# Week 13 — Lab report

**Name:** Abylaikhan Orynbassar
**Group:**
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | b26d2d9 |
| Stack (language, framework, test runner) | TypeScript, React 18 + Vite 5, Vitest 3.2.4 |
| Test command | `npm test` (from `week-13/app/`, runs `vitest run`) |
| My GitHub username | RiceEnjoyer21 |
| My reviewer's GitHub username (reviews my PR) | hnzwii |
| The classmate whose PR I review (GitHub username) | hnzwii |
| AI chat for Parts 7–8 (tool) | ChatGPT (free) |
| Its exact model (with its version, or `not displayed`) | not displayed |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm ci` (from `week-13/app/`) |
| Test command in `app/README.md` | `npm test` (runs `vitest run`) |
| What `app/.gitignore` excludes | `.env`, `node_modules`, `dist`, `dist-ssr`, `coverage/`, `*.local`, log files (`*.log`, `npm-debug.log*` …), editor files (`.vscode/*`, `.idea`, `.DS_Store`) |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
$ git check-ignore -v week-13/app/.env week-13/app/node_modules
week-13/app/.gitignore:23:.env	week-13/app/.env
week-13/app/.gitignore:9:node_modules	week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
$ npm test

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.4 C:/Users/LOQ/Desktop/SWE/se-practice/week-13/app

 ✓ src/booking.test.ts (24 tests) 48ms
 ✓ src/availability.test.ts (29 tests) 27ms
 ✓ src/explain.test.ts (13 tests) 139ms

 Test Files  3 passed (3)
      Tests  66 passed (66)
   Start at  22:38:35
   Duration  3.26s (transform 406ms, setup 0ms, collect 630ms, tests 214ms, environment 1ms, prepare 7.85s)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #20 | #21 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | For 11:30, 121 min the page shows `too_long` with "A booking can last at most 120 minutes." It does not say what was entered or what to do. | No test pins the 121-minute message; the existing test checks only the reason code `too_long`. |
| Expected behaviour | The message says the limit (120 minutes), the entered duration (121) and what to do (choose 120 or less, or split the booking). The reason code stays `too_long`; booking decisions and B1/B2 do not change. | A test that fails if the message or the code for 11:30 + 121 min changes. |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes: 121 min is still `too_long`, 120 min is still `available`. AC6 invalid inputs show understandable feedback: the 121-minute message names 120, 121 and the next step. | C3: 11:30, 121 min is `too_long` and the message names the 120-minute limit and 121. C2: 11:30, 120 min is still `available`. |
| Owner (assignee) | RiceEnjoyer21 | RiceEnjoyer21 |
| Labels | `enhancement` | `test` |
| Status (board column or open / closed) | open | open |
| Linked to | #21 (it says `Related to #20`) | `Related to #20` |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->

`evidence/issues.png` is the repository's issue list (Issues → Open 2): #21 "Add a regression test for 121 minutes" with the label `test` and #20 "Improve feedback for invalid duration > 120" with the label `enhancement`, both open and both assigned to RiceEnjoyer21 (avatar on the right).

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | `fix/duration-feedback` |
| Created from | `week-13` at the baseline commit b26d2d9 |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| bc2819a | Explain the 120-minute limit for long requests (#20) | #20 |
| c525aa2 | Add C3 regression test for the 121-minute message (#21) | #21 |
| 4be6dda | Test that 150 minutes shows the entered duration (review, #21) | #21 (after hnzwii's review comment) |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `src/validation.ts` | only the `too_long` message (rule 3): it now names the entered duration, the 120-minute limit and what to do; the reason code, the `> MAX_DURATION_MINUTES` check and the rule order are unchanged | #20 |
| `src/availability.test.ts` | a new `describe` block: `C3: 121 minutes is too_long and says the limit`, `150 minutes is too_long and the message shows the duration entered` (added after review) and `C2: 120 minutes, the limit, is still available` | #21 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | `too_long` · A booking can last at most 120 minutes. |
| After (branch) | `too_long` · 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time` · Enter a duration from 1 to 120 minutes. | `invalid_time` · Enter a duration from 1 to 120 minutes. | PASS |
| C2 | 11:30, 120 min (ends 13:30) | `available` | `available` · Room A-101 is available 11:30-13:30. | `available` · Room A-101 is available 11:30-13:30. | PASS |
| C3 | 11:30, 121 min | `too_long`, with the new message | `too_long` · A booking can last at most 120 minutes. | `too_long` · 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking. | PASS |
| C4 | 10:30, 60 min | `overlap` | `overlap` · Overlaps the booking 10:00-11:00. | `overlap` · Overlaps the booking 10:00-11:00. | PASS |
| C5 | 11:30, 60 min, blocked = yes | `room_blocked` | `room_blocked` · Room A-101 is blocked. | `room_blocked` · Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min (ends when B2 starts) | `available` | `available` · Room A-101 is available 13:00-14:00. | `available` · Room A-101 is available 13:00-14:00. | PASS |
| C7 | run C1–C6, then look at the bookings | still exactly B1 and B2 · `unchanged` | `unchanged` · B1 10:00-11:00, B2 14:00-15:00 | `unchanged` · B1 10:00-11:00, B2 14:00-15:00 | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->

`week-13/app/src/availability.test.ts`, block "Week 13 regression: the 121-minute message":
"C3: 121 minutes is too_long and says the limit", "150 minutes is too_long and the message shows the duration entered" (added in 4be6dda after the review) and "C2: 120 minutes, the limit, is still available".

The test command and its **real** output on the branch:

```text
$ npm test   # at c525aa2, before the review
> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.4 C:/Users/LOQ/Desktop/SWE/se-practice/week-13/app

 ✓ src/booking.test.ts (24 tests) 16ms
 ✓ src/availability.test.ts (31 tests) 10ms
 ✓ src/explain.test.ts (13 tests) 111ms

 Test Files  3 passed (3)
      Tests  68 passed (68)
   Start at  23:02:07
   Duration  1.47s (transform 190ms, setup 0ms, collect 301ms, tests 137ms, environment 1ms, prepare 412ms)

$ npm test   # at 4be6dda, after the review fix
> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.4 C:/Users/LOQ/Desktop/SWE/se-practice/week-13/app

 ✓ src/booking.test.ts (24 tests) 43ms
 ✓ src/availability.test.ts (32 tests) 26ms
 ✓ src/explain.test.ts (13 tests) 143ms

 Test Files  3 passed (3)
      Tests  69 passed (69)
   Start at  23:18:18
   Duration  3.93s (transform 421ms, setup 0ms, collect 684ms, tests 212ms, environment 1ms, prepare 7.18s)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->

Both show the page with start 11:30, duration 121, now 09:00, room not blocked. `before.png` (baseline b26d2d9): Unavailable, "A booking can last at most 120 minutes.", isAvailable false, reasonCode `too_long`. `after.png` (branch `fix/duration-feedback`): Unavailable, "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking.", isAvailable false, reasonCode `too_long`. In both, the bookings list still shows exactly B1 10:00-11:00 and B2 14:00-15:00; only the message differs.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/RiceEnjoyer21/se-practice/pull/22 |
| Base ← compare | `week-13` ← `fix/duration-feedback` |
| Title | Explain the 120-minute limit in the too_long message |
| Issues linked | #20, #21 |

The description as it stands on GitHub, pasted:

```text
## Problem
Related to #20 and #21.
For 11:30, 121 min the page answered `too_long` with "A booking can last at most 120 minutes." It did not say what the student entered or what to do (#20). No test pinned that message (#21).

## Changed files
- `week-13/app/src/validation.ts` — only the `too_long` message: it now names the entered duration, the 120-minute limit and the next step. The reason code, the `> 120` check and the rule order are unchanged. (#20)
- `week-13/app/src/availability.test.ts` — regression tests "C3: 121 minutes is too_long and says the limit" and "C2: 120 minutes, the limit, is still available". (#21)

## Test evidence
- `npm test`: 3 files, 68 tests passed (66 on the baseline b26d2d9 + 2 new).
- C1–C7 run on the baseline and on this branch: every reason code is the same (C1 invalid_time, C2 available, C3 too_long, C4 overlap, C5 room_blocked, C6 available, C7 bookings unchanged). Only C3's message changed:
  - before: "A booking can last at most 120 minutes."
  - after: "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking."
- Screenshots: before / after (11:30, 121 min).

## Risks
- Low. One message string changed; booking decisions and the bookings B1/B2 are untouched.
- The message now shows the entered number. It is the parsed whole number, not the raw field text, and React escapes it, so no markup can be injected.
- Any other test or UI text that compared the old message exactly would need updating (none in this repo: the suite passes).
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | hnzwii |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | (on `week-13/app/src/validation.ts`, the new message) When the message says "split the booking," does that mean the student should create two separate bookings? Would it help to say that explicitly? | Yes, it means creating two separate bookings. I kept the wording short to fit the error toast, but I'm happy to make it explicit if you think students might find it confusing. | no: the message already offers two options (120 or less, or split); I kept it short and offered to make it explicit if the reviewer thinks students find it confusing |
| 2 | (on `week-13/app/src/availability.test.ts`, the C3 test) Could we also test a different duration, like 150 minutes, to verify that the message shows the duration the student entered? | Done in 4be6dda. I added a test for 150 minutes that checks the message contains "150" and still mentions the 120-minute limit, so we know the entered duration is used and not hardcoded. | yes: added the test "150 minutes is too_long and the message shows the duration entered" in 4be6dda; suite 69 passed |

**Decision:** approve

<!-- The reviewer's justification, as written on the PR. Write below this line -->

The new message shows the entered duration, and the regression tests confirm that 120 minutes is allowed and 121 minutes still returns too_long.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | none: hnzwii did not open a week-13 PR before the deadline (see §9.5) |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- My justification, as I wrote it on the PR. Write below this line -->

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

[Second message, because the first answer said it did not have the diff:]
Here is the diff (evidence/fix.diff):
<the full content of week-13/evidence/fix.diff, as committed>
```

The answer, unedited:

```text
[First answer, before the diff was sent:]
I can perform the review in read-only mode, with three independent reviewer passes:

1. **Security reviewer** — permissions, authentication/authorization, secrets exposure, injection, unsafe input handling, and trust boundaries.
2. **Performance reviewer** — unnecessary computation, inefficient queries, memory usage, redundant operations, and potential regressions.
3. **Test reviewer** — missing edge cases, inadequate coverage, weak assertions, and tests that could pass despite incorrect behavior.

I don't currently have the PR diff or repository contents.

**Please provide one of the following:**

- Paste the pull request diff.
- Upload a `.patch` or `.diff` file.
- Share the PR URL (if publicly accessible).

### **Review output**

I'll report findings in this format:

| Reviewer    | File and line           | Severity | Finding                  |
| ----------- | ----------------------- | -------- | ------------------------ |
| Security    | `src/auth.ts:42`        | High     | Description and evidence |
| Performance | `src/api.ts:87`         | Medium   | Description and evidence |
| Testing     | `tests/auth.test.ts:25` | Low      | Description and evidence |

For every finding, I'll include:

- **Evidence:** Specific code and why it is problematic.
- **Impact:** What could go wrong.
- **Recommendation:** What should be addressed.

I'll also provide:

- Three separate reviewer assessments.
- Consolidated findings without duplicates.
- A final PR verdict: Approve, Request Changes, or Needs Discussion.



Read-only review

&#x20;No files will be edited, rewritten, or modified. I'll review the diff three times from the three specified perspectives.

[Second answer, after the diff:]
Pull request review — evidence/fix.diff
Read-only review completed
Review approach: Three independent passes over the supplied diff: security, performance, and testing. No files were modified.
1. Security reviewer
Scope: Permissions, secrets, input validation, injection risks, and unsafe handling of user-controlled values.
No findings
Check	Result	Evidence
Authorization and permissions	No issue identified	No permission or access-control changes.
Secrets exposure	No issue identified	No credentials, tokens, or sensitive configuration added.
Input injection	No issue identified	The duration is interpolated into a message string, not executed as code or used in a query.
Input validation	No new vulnerability identified	The existing durationMinutes > MAX_DURATION_MINUTES validation remains in place.
Information disclosure	No issue identified	The message reveals the submitted duration and an existing booking limit.

Assessment: The change only improves the rejection message for an existing validation rule. No apparent security regression.
2. Performance reviewer
Scope: Unnecessary computation, memory allocation, repeated work, and potential performance regressions.
No findings
Check	Result	Evidence
Computational complexity	No regression	The existing duration comparison remains a constant-time operation.
String construction	No significant concern	Template interpolation occurs only when a request exceeds the maximum duration.
Memory allocation	No significant concern	Only a short rejection message is constructed.
Database/network operations	No issue identified	No additional I/O introduced.
Existing behavior	Preserved	The validation still rejects durations greater than 120 minutes.

Assessment: The change introduces negligible overhead. It does not add loops, repeated validation, expensive operations, or additional dependencies.
3. Test reviewer
Scope: Missing cases, weak assertions, boundary conditions, and regression coverage.
Finding T1 — Redundant assertions in the new regression test
Low
- File: week-13/app/src/availability.test.ts
- Line: 143–147 (added lines)
- Evidence:
The test checks:
- toContain('120 minutes')
- toContain('121')
- toMatch(...)
- toBe(...) with the complete expected message.
The final exact-string assertion already guarantees all three preceding conditions.
- Impact: The test contains redundant assertions, making it slightly more verbose without increasing coverage.
- Recommendation: Consider retaining the exact-string assertion alone, or use the individual assertions if partial message compatibility is the intended contract.
Test coverage assessment
Scenario	Coverage
Duration of 121 minutes	Covered
Duration of exactly 120 minutes	Covered
Rejection reason code	Covered
Availability flag	Covered
Maximum-duration wording	Covered
Suggested corrective action	Covered
Other durations above 120	Not explicitly tested

Potential coverage gap: There is no explicit test for a substantially larger duration, such as 180 minutes. The current implementation appears to handle this correctly through interpolation and the existing comparison, so this is not a demonstrated defect.

4. Consolidated findings
ID	Reviewer	File	Severity	Finding
T1	Test	availability.test.ts:143–147	Low	Redundant assertions

Total findings:
- High: 0
- Medium: 0
- Low: 1
- Security findings: 0
- Performance findings: 0
5. Final PR verdict
Recommendation
Approve with minor nit

The implementation is straightforward and preserves the existing validation behavior.

Positive observations:
- The 120-minute boundary is preserved.
- The rejection message now identifies the submitted duration.
- The maximum allowed duration comes from MAX_DURATION_MINUTES, avoiding a duplicated hardcoded limit.
- The regression test checks both the rejection and acceptance boundaries.
- No security or meaningful performance concerns were identified.
Minor improvement: Simplify the redundant assertions in the new test.

Review limitation: This assessment is based on the supplied diff only. I have not inspected the surrounding implementation, executed the test suite, or verified runtime behavior.

Overall conclusion: No blocking issues found. I would approve this PR with the minor test-maintenance observation above.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | Input injection: "the duration is interpolated into a message string, not executed as code" (no security finding) | `week-13/app/src/validation.ts:58` | low | confirmed | The interpolated value is `durationMinutes` from `parseWholeNumber` (`validation.ts:31`, regex `^-?\d+$`), so only digits reach the message; `App.tsx:152` renders `{result.message}` as text, which React escapes. The existing test "hostile and malformed durations" (`<img ...>` → `invalid_time`) passes on the branch. |
| performance | "Template interpolation occurs only when a request exceeds the maximum duration"; no regression | `week-13/app/src/validation.ts:55-61` | low | confirmed | Read the code: the template string is built inside `if (durationMinutes > MAX_DURATION_MINUTES)`, once per check, no loop and no new import; the suite still runs in about the same time (tests 137-214 ms before and after). |
| tests | T1: redundant assertions: the exact `toBe` already implies the `toContain`/`toMatch` checks | `week-13/app/src/availability.test.ts:141-147` | low | confirmed | Read lines 141-147: `toContain('120 minutes')`, `toContain('121')` and `toMatch` (141-143) are implied by `toBe` (144-147). The AI's line numbers 143-147 are off by two. Kept on purpose: if the wording is rephrased, the partial checks show which requirement of §3.3 broke. |
| tests | Coverage gap: no test for another duration above 120, e.g. 180 minutes | `week-13/app/src/availability.test.ts:137` | low | confirmed | Searched all `src/*.test.ts` for `'180'`: none; only 121 is tested above the limit (`availability.test.ts:38`, `:87`, `:137`). Not a defect: rule 3 uses the same `>` check for every value, but the message for other numbers is not pinned. |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project files (week-13/app/): package.json, package-lock.json, src/contract.ts, src/validation.ts, src/availability.ts, src/availability.test.ts, src/booking.ts, src/booking.test.ts, src/explain.ts, src/explain.test.ts, src/App.tsx, src/main.tsx, README.md, .gitignore.
Test command: npm test (from week-13/app/, runs vitest run). Install: npm ci.
```

The answer, unedited:

```text
  Below is a bounded, copy-ready task specification for a background coding agent. It sets a strict **121-minute execution window**, limits repository permissions, requires isolated Git work, and makes human approval mandatory before merging.

  # Background Agent Task: Week 13 Validation Test

  ## 1. Mission

  Perform a bounded validation and quality-assurance task on the application in `week-13/app/`.

  The objective is to inspect the existing implementation, identify validation-related defects, make only focused and necessary corrections, and run the local test suite.

  **Hard execution limit: 121 minutes.**

  The agent must produce:

  1. A reviewable Git diff.
  2. Complete local test output.
  3. A concise, reviewable pull request (PR) description.
  4. A summary of changes, test results, limitations, and unresolved issues.

  Do not merge or deploy anything.

  ## 2. Execution boundaries

  - Start a dedicated feature branch from the existing working branch's starting commit.
  - Use an isolated working environment.
  - Preserve existing user changes; do not overwrite or discard unrelated work.
  - Use fictional test data exclusively.
  - Do not access production data, credentials, customer records, or live booking systems.
  - Do not deploy, publish, or release the application.
  - Do not merge the feature branch.
  - Do not modify files outside the approved project scope.

  ### Time budget

  | Phase                                | Maximum time    |
  | ------------------------------------ | --------------- |
  | Repository inspection                | 15 minutes      |
  | Dependency verification and setup    | 15 minutes      |
  | Validation and implementation review | 25 minutes      |
  | Focused edits                        | 30 minutes      |
  | Local testing and regression checks  | 25 minutes      |
  | Diff and PR documentation            | 11 minutes      |
  | **Total**                            | **121 minutes** |

  The agent must stop when the 121-minute limit expires, regardless of completion status.

  ## 3. Approved project scope

  Repository root: `week-13/app/`

  Only the following files may be inspected or modified:

  - `package.json`
  - `package-lock.json`
  - `src/contract.ts`
  - `src/validation.ts`
  - `src/availability.ts`
  - `src/availability.test.ts`
  - `src/booking.ts`
  - `src/booking.test.ts`
  - `src/explain.ts`
  - `src/explain.test.ts`
  - `src/App.tsx`
  - `src/main.tsx`
  - `README.md`
  - `.gitignore`

  No other files may be edited.

  Repository-wide Git metadata operations necessary for branch creation and diff generation are permitted. Do not modify Git configuration or hooks.

  ## 4. Permitted operations

  The agent may perform only:

  1. Read-only repository inspection.
  2. Inspection of the approved source files and project configuration.
  3. Dependency installation using `npm ci`, if necessary.
  4. Focused edits to approved files.
  5. Local execution of tests.
  6. Local Git operations required to create the feature branch and commit the proposed changes.
  7. Generation of a reviewable diff and PR description.

  ### Prohibited operations

  The agent must not:

  - Deploy or publish any code.
  - Merge branches or PRs.
  - Push changes to remote repositories without explicit human authorization.
  - Modify CI/CD workflows or deployment configuration.
  - Access external databases or production APIs.
  - Make real bookings or availability requests.
  - Introduce real personal or customer data.
  - Install additional packages unless explicitly authorized.
  - Run destructive commands.
  - Modify files outside the approved scope.
  - Change unrelated application behavior or perform broad refactoring.
  - Disable, skip, weaken, or remove existing tests to obtain a passing result.

  ## 5. Validation objectives

  Inspect the existing implementation and tests for:

  ### A. Contract integrity

  - Check consistency between `contract.ts` and consumers.
  - Check required fields and expected data shapes.
  - Identify inconsistent types or assumptions.

  ### B. Input validation

  - Check missing, malformed, and boundary-value inputs.
  - Check invalid values and unexpected input types.
  - Check that invalid input is rejected predictably.
  - Check that valid input remains accepted.

  ### C. Availability behavior

  - Inspect availability logic and its test coverage.
  - Verify deterministic behavior using fictional fixtures.
  - Check relevant edge cases without connecting to live services.

  ### D. Booking behavior

  - Inspect booking validation and business rules.
  - Verify invalid booking requests are handled safely.
  - Verify valid fictional test cases behave as expected.
  - Ensure no real booking operation is triggered.

  ### E. Explanation behavior

  - Inspect error and validation explanations.
  - Check that explanations are consistent with actual validation outcomes.
  - Check that failure cases provide useful, understandable feedback.

  ### F. Application integration

  - Inspect relevant integration points in `App.tsx` and `main.tsx`.
  - Avoid unnecessary UI or architectural changes.

  ## 6. Test data requirements

  All test data must be fictional and locally generated.

  Use synthetic names, identifiers, dates, availability records, and booking references.

  Do not copy production records or use real customer information.

  Tests must be deterministic and must not depend on:

  - Live APIs.
  - External databases.
  - Real-time availability.
  - Production credentials.
  - Network-dependent services.

  ## 7. Installation and test commands

  Working directory:

  `week-13/app/`

  Install dependencies, if required:

  `npm ci`

  Run the complete test suite:

  `npm test`

  The expected test runner is:

  `vitest run`

  Capture the actual command output, exit code, and test summary.

  Do not report tests as passing unless the command actually completes successfully.

  If installation or testing fails, record the failure and relevant diagnostic output. Do not conceal or bypass failures.

  ## 8. Implementation rules

  - Prefer the smallest change that fixes a demonstrated issue.
  - Preserve existing interfaces unless a change is necessary.
  - Add or adjust focused tests for identified defects.
  - Retain existing test coverage and assertions.
  - Avoid unrelated formatting changes.
  - Explain any behavioral changes.
  - Do not invent requirements unsupported by the existing code or tests.

  If no actionable defect is found, do not make speculative changes. Return the inspection findings and test results with an empty diff.

  ## 9. Git workflow

  1. Record the starting commit.
  2. Inspect the working tree and preserve existing changes.
  3. Create an isolated feature branch:

     `agent/week-13-validation-121min`
  4. Perform all approved work on that branch.
  5. Review the final diff for scope violations and unrelated changes.
  6. Commit the focused changes locally, if appropriate.
  7. Do not push or merge without human authorization.

  ## 10. Required deliverables

  Return the following:

  ### Deliverable A: Git diff

  - Complete diff against the starting commit.
  - List of changed files.
  - Brief explanation of each change.
  - Confirmation that no unauthorized files were modified.

  ### Deliverable B: Test output

  - Installation result.
  - Exact test command.
  - Actual test output.
  - Exit code.
  - Passed, failed, and skipped test counts, where available.
  - Any unresolved failures.

  ### Deliverable C: PR description

  Prepare a PR description containing:

  **Title:** Week 13 – Focused Validation Improvements

  **Summary**\
  Describe the purpose and scope of the changes.

  **Changes**\
  List the specific files and behaviors affected.

  **Validation**\
  Describe the tests executed and their actual results.

  **Test data**\
  Confirm that only fictional, local test data was used.

  **Risk assessment**\
  Identify potential regressions and remaining limitations.

  **Out of scope**\
  Confirm that no deployment, production integration, or real booking operation occurred.

  **Review checklist**

  - Diff reviewed.
  - Changes limited to approved files.
  - Existing tests preserved.
  - New or updated tests reviewed.
  - `npm test` executed.
  - Test results accurately reported.
  - Human review required before merge.

  ## 11. Human approval and stopping conditions

  The agent must not merge or deploy under any circumstances during this task.

  A human reviewer must inspect and explicitly approve the resulting changes before any merge is considered.

  Stop immediately if:

  - The execution window reaches 121 minutes.
  - Work requires modifying an unauthorized file.
  - Production credentials or real customer data become necessary.
  - A destructive or externally consequential operation appears necessary.
  - Repository state cannot be safely isolated.
  - A test requires a live external service.

  When stopping early, preserve the current work and report the reason, completed work, remaining work, and available diff.

  ## 12. Final response format

  Return a final report in this order:

  1. **Execution status:** Completed, partially completed, or stopped.
  2. **Elapsed time:** Actual duration, maximum 121 minutes.
  3. **Feature branch:** Branch name and starting commit.
  4. **Files changed:** Exact list.
  5. **Git diff:** Complete reviewable patch.
  6. **Test results:** Exact command, output, and exit code.
  7. **PR description:** Ready for human review.
  8. **Safety confirmation:** No production access, real data, deployment, or merge.
  9. **Outstanding issues:** Any unresolved findings or limitations.

  **Final authorization rule: Prepare the changes for human review only. Human approval is mandatory before merge. Deployment is prohibited.**

  ### **Recommended execution controls**

  For stronger enforcement, configure the background agent with:

  - A 121-minute hard timeout at the orchestration level, not merely a prompt instruction.
  - Write access restricted to the approved files and isolated branch.
  - Network access disabled except where dependency installation is explicitly permitted.
  - No production credentials or deployment permissions.
  - No automatic PR merge.
  - Human review as a mandatory approval gate.

  **Important:** The task specification establishes the agent's instructions; actual filesystem, network, and Git permissions should also be enforced by the execution environment.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | #21: add a regression test that pins the 121-minute result (11:30, 121 min → `too_long`, message names 120 and 121) and keeps C2 (120 min) `available`. Nothing else: no change to booking logic, rule order or B1/B2. (The AI read "121-minute" as the runtime and widened the goal to a general validation review: corrected.) |
| Allowed files | Edit only `week-13/app/src/availability.test.ts`. Read-only: `week-13/app/src/validation.ts`, `week-13/app/src/contract.ts`, `week-13/app/src/availability.ts`, `week-13/app/README.md`. (The AI allowed edits to 14 files including `package.json` and `booking.ts`: corrected.) |
| Allowed commands | `git status`, `git diff`, `git log`, `git checkout -b`, `git add`, `git commit`, `git push origin agent/issue-21-c3-test` (that branch only), `npm ci`, `npm test` (from `week-13/app/`). No other shell commands. |
| Runtime limit | 20 minutes of wall time, then stop and return what exists (the change is one test block; the AI's 121 minutes was the case's duration, not a runtime) |
| Sandbox | A fresh clone in a disposable container; only the branch `agent/issue-21-c3-test`, created from `week-13`; network only for `npm ci` from the npm registry and for pushing that one branch; no other repository, no access to the host |
| Forbidden | secrets and credentials (`.env`, keys, tokens), production access or real user data, deployment or publishing, a direct push or merge into `main` or `week-13`, changing booking decisions, reason codes, rule order or B1/B2, editing or deleting existing tests, adding packages |
| Must return | the branch `agent/issue-21-c3-test`, the diff against `week-13`, the full `npm test` output (test logs, with the count), and a pull request into `week-13` with Problem (#21), Changed files, Test evidence and Risks |
| Human approval | RiceEnjoyer21 (the author) reads the diff and reruns `npm test`; then a classmate reviewer approves the pull request on GitHub. Only after that approval does the author press Merge. The agent never merges. |
| Rollback | Close the pull request without merging and delete the branch `agent/issue-21-c3-test`; if it was already merged, `git revert <merge commit>` on `week-13` and push, then rerun `npm test` and C1–C7. |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #20 and #21 have current and expected behaviour and acceptance criteria (§3.1); #21 says `Related to #20`; the PR description says "Related to #20 and #21" and every branch commit names one of them |
| Diff is focused; no secrets or unrelated changes | yes | `evidence/fix.diff`: 2 files, both in `week-13/app/src/` (`validation.ts`: only the `too_long` message; `availability.test.ts`: 3 new tests); no `.env`, keys or `node_modules`; the report and screenshots are committed on `week-13`, not on the branch |
| Required tests pass and evidence is visible | yes | `npm test` at 4be6dda: 3 files, 69 tests passed (§5.2); C1–C7 all PASS with the same reason codes before and after (§5.1); `before.png` / `after.png` |
| Reviewer questions are answered | yes | both of hnzwii's comments answered on PR #22 (`evidence/pr-review.png`, §7.1); the 150-minute test was added in 4be6dda |
| Human reviewer approves before merge | yes | hnzwii (a classmate, not me) approved PR #22 on GitHub before I merged it ("1 approval"); I never approved my own PR |

**Decision:** MERGED

| | |
| --- | --- |
| Merge commit (if merged) | 78f8a8b (Merge pull request #22 from RiceEnjoyer21/fix/duration-feedback) |
| Blocker and next step (if NO MERGE) | — (merged) |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
*   78f8a8b (HEAD -> week-13, origin/week-13) Merge pull request #22 from RiceEnjoyer21/fix/duration-feedback
|\  
| * 4be6dda (origin/fix/duration-feedback, fix/duration-feedback) Test that 150 minutes shows the entered duration (review, #21)
| * c525aa2 Add C3 regression test for the 121-minute message (#21)
| * bc2819a Explain the 120-minute limit for long requests (#20)
* | f0999f9 week-13: before and after screenshots of the 121-minute message
* | 7759d36 week-13: issues, fix.diff, test evidence, AI review and agent task in the report
|/  
* b26d2d9 week-13: baseline with README and .gitignore
* 0b34796 (origin/main, origin/HEAD, main, list) Update README
* 8d11c19 Delete .gitignore
* 6486d7a Initial commit
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #20 (the message), #21 (the regression test) |
| Branch | `fix/duration-feedback` (from `week-13` at b26d2d9) |
| Commit IDs | bc2819a (#20), c525aa2 (#21), 4be6dda (#21, after review); merge 78f8a8b |
| Pull request | #22 https://github.com/RiceEnjoyer21/se-practice/pull/22 (`week-13` ← `fix/duration-feedback`) |
| Reviewer | hnzwii: 2 comments, both answered, approved |
| Test result | `npm test` 69 passed (3 files); C1–C7 PASS, reason codes unchanged, only C3's message new |
| Final merge status | MERGED into `week-13` as 78f8a8b; #20 and #21 closed by hand with a comment naming #22 |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L8 | §7.2 is empty because I had no PR to review: my reviewer hnzwii (the only classmate I found) reviewed and approved my PR #22, but did not open her own `fix/duration-feedback` PR before the deadline, so there was nothing for me to comment on. I did not invent comments. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->

The review did more than approve the fix. hnzwii asked whether a duration other than 121 would also show in the message (#21). My C3 test only checked 121, so if I had hardcoded "121" in validation.ts the suite would still pass. The 150-minute test added in 4be6dda now proves the entered value is used. Her first comment, about "split the booking", I answered but did not change, because the message already gives two options. The AI review confirmed there was no injection risk, since only digits from parseWholeNumber reach the message, but its line numbers for T1 were off by two, so I checked every finding myself. The agent-task draft read "121-minute" as a runtime limit and allowed edits to 14 files; I narrowed it to one test file and 20 minutes. C1–C7 kept the same reason codes.

# Week 11 — Lab report

**Name:**
**Group:**
**Date:** 29 November 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | Claude Code (VS Code extension) |
| Its exact model (with its version, or `not displayed`) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Assistant I reviewed with (tool) | |
| Its exact model (with its version, or `not displayed`) | |
| Starting point (`week-10` or `week-08`) | week-10 |
| Baseline commit — the checkpoint of Part 0 | 52445da |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer (Windows 11, Node + npm, Git Bash) |
| Vitest version (the `RUN  v…` line of a run) | v3.2.4 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-11/app/` before any change. **Exists:** `yes` or `no`. **Result:**
`pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 24 tests in `src/booking.test.ts`, all green (also `npm test`) |
| `npm run build` | yes | pass | `vite build`, 1569 modules, built in 2.30s; only a "caniuse-lite is outdated" notice |
| `npm run lint` | yes | pass | `eslint .`, no warnings or errors |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
 RUN  v3.2.4 c:/Users/LOQ/Desktop/SWE/se-practice/week-11/app

 ✓ src/booking.test.ts (24 tests) 11ms

 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:18:06
   Duration  833ms (transform 38ms, setup 0ms, collect 44ms, tests 11ms, environment 0ms, prepare 602ms)
```

Floor: **24 tests**. All of them stay in the project.

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | `app/src/booking.ts`: `canBook(request)` (true/false), both it and the page's `evaluateAvailability(room, start, end, now)` built on the private `findViolations` |
| The UI component | `app/src/App.tsx`: `App` (the form), the verdict is shown by `VerdictCard` |
| The repository instructions | `app/AGENTS.md` (patched in Week 10: AC1–AC6, commands, no login / database / backend, no secrets) |

---

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

<!-- The deck's sentence, exactly. -->

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

One row per field. **Validation** is what you reject, and how.

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string, 1–60 characters after `trim()` | reject if not a string, empty/blank after trimming, or longer than 60; rejected before the adapter is called. Treated as data only, never as an instruction |
| `start` | input | string `"HH:MM"`, 00:00–23:59 | reject unless it is exactly two digits, a colon and two digits, with hours 00–23 and minutes 00–59 |
| `end` | input | string `"HH:MM"`, 00:00–23:59 | same pattern as `start`; the order of start and end is *not* checked here, because `invalid_time` must still be explainable |
| `isAvailable` | input | boolean, from `canBook` | reject if not a boolean, or if it disagrees with `reasonCode` (`true` only with `available`) |
| `reasonCode` | input | one of `available`, `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, from `availabilityReason` | reject any other value |
| `explanation` | output | `{ explanation: string }` | rejected (→ fallback) if not a string, empty after trimming, more than 280 characters, more than two sentences, disagrees with `isAvailable` (says "unavailable / not available / cannot" when available, or lacks it when unavailable), or contains a time `HH:MM` that is neither `start` nor `end` |

### 3.3 Acceptance criteria and failure behaviour

F1–F5 (README §3.4), then what the student sees in each failure:

<!-- Write below this line -->

- **F1** Existing availability and overlap rules remain unchanged. *(All 24 Week 10 tests stay and pass; `canBook` becomes `availabilityReason(request) === 'available'`.)*
- **F2** The explanation agrees with the deterministic result; no invented booking details. *(Output check: status words and times.)*
- **F3** Empty, malformed or overly long input is rejected. *(Input check before the adapter is called.)*
- **F4** API timeout, error or unavailable key produces a safe fallback. *(Timeout + try/catch → deterministic fallback text from `reasonCode`.)*
- **F5** A user can distinguish generated explanation from confirmed booking status. *(Separate panel labelled "Generated explanation (mock), not a booking decision"; the status card stays as it is.)*

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | The status card unchanged; in the explanation panel: "Cannot explain this request: <what is wrong>". The adapter is not called |
| The model times out | After the timeout (2000 ms) the deterministic fallback sentence for the reason code, marked "Fallback explanation (model timed out)"; status unchanged |
| The model fails (error, no key) | The same fallback sentence, marked "Fallback explanation (model unavailable)"; status unchanged |
| The model's answer contradicts the decision, or invents a detail | The answer is never shown; the fallback sentence is shown instead, marked "Fallback explanation (model answer rejected)"; status unchanged |

### 3.4 The flow

A written flow with arrows (`->`), or a diagram in a code block. Name your checker function and the
adapter, and say which one decides availability.

```text
student input (room, start, end, now)
  -> App.tsx parses "HH:MM" -> minutes
  -> booking.ts: availabilityReason(request) -> reasonCode      <- THE RULE ENGINE DECIDES
               canBook(request) = (reasonCode === 'available') -> isAvailable
  -> status card shows Available / Unavailable                 (final, never changed later)
  -> [Explain availability] click
  -> explain.ts: explainAvailability({ roomLabel, start, end, isAvailable, reasonCode }, adapter, 2000)
       -> validateInput            -- invalid -> "cannot explain" message, adapter NOT called
       -> adapter (mockAdapter, or failingAdapter for "Simulate API failure"), raced against a 2000 ms timeout
       -> validateOutput           -- timeout / error / bad answer -> fallbackExplanation(reasonCode)
  -> explanation panel "Generated explanation (mock), not a booking decision"
```

**Who decides:** only `availabilityReason` / `canBook` in `booking.ts`. The adapter only receives the
decision as input and returns text; `explainAvailability` never changes `isAvailable`, and the page
never reads the decision from the explanation.

---

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

What you sent, exactly (the deck's prompt, and the contract if you sent it):

```text
Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.

Contract (week-11/README.md §3, and lab-report.md §3.2–3.4):
- booking.ts: add availabilityReason(request) returning one of: invalid_time, past_time, too_long, room_blocked, overlap, available (same rules and order as canBook); canBook = availabilityReason(request) === 'available'.
- explain.ts: explainAvailability(input, adapter, timeoutMs) with input { roomLabel, start, end, isAvailable, reasonCode } and output { explanation: string }; an exported mockAdapter; a fallback built from the reason code; a timeout.
- App.tsx: an "Explain availability" button, a panel labelled "Generated explanation (mock), not a booking decision", and a "Simulate API failure" checkbox.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Changed files (3), all under week-11/app/src/. No package added, no network call, no key, no login,
no database, no backend.

1. booking.ts (modified, rules unchanged)
   - Added REASON_CODES = invalid_time, past_time, too_long, room_blocked, overlap, available, and
     the type ReasonCode.
   - findViolations (the single private copy of the rules) now returns { code, message } per broken
     rule instead of a bare message. The conditions, their order and the early return on an invalid
     interval are exactly as before; only a code is attached to each message.
   - New availabilityReason(request): the code of the first violation, or 'available'.
   - canBook(request) is now availabilityReason(request) === 'available' - same true/false as
     before, because "no violation" <=> 'available'.
   - evaluateAvailability returns the same Verdict and the same messages (it maps v.message).

2. explain.ts (new)
   - The contract types: ExplainInput { roomLabel, start, end, isAvailable, reasonCode },
     ExplainOutput { explanation }, ExplanationAdapter (input, AbortSignal) => Promise<ExplainOutput>.
   - validateInput: roomLabel a string of 1-60 chars after trim; start/end "HH:MM" 00:00-23:59;
     isAvailable boolean; reasonCode one of the six; isAvailable must equal (reasonCode ===
     'available'). Invalid input -> { status: 'rejected', error } and the adapter is NOT called.
   - validateOutput: explanation is a non-empty string, <= 280 chars, <= 2 sentences, agrees with
     isAvailable (a negative word such as "unavailable" / "cannot" iff unavailable), and every HH:MM
     in it is the request's start or end.
   - fallbackExplanation(input): one deterministic sentence per reason code.
   - mockAdapter: builds "<room> is (un)available for <start>-<end>. This is because <reason>." from
     the structured input only. failingAdapter: always throws (the page's "Simulate API failure").
   - explainAvailability(input, adapter, timeoutMs = 2000): validate input -> race the adapter
     against a setTimeout (which also aborts an AbortController) -> validate output. Timeout, a
     thrown error or a rejected output -> the fallback, with fallbackReason timeout / error /
     invalid_output. The result's isAvailable is always copied from the validated input; the adapter
     receives a copy, so it cannot change the decision. The timer is cleared in finally.

3. App.tsx (modified)
   - Imports availabilityReason, canBook from booking.ts and the explain module.
   - New state: simulateFailure, explaining, explanation. Any change to the form (which already
     reset "submitted") now also clears the old explanation.
   - onExplain builds the same BookingRequest the verdict uses, takes isAvailable from canBook and
     reasonCode from availabilityReason, and calls explainAvailability with mockAdapter, or
     failingAdapter when "Simulate API failure" is ticked.
   - New ExplanationPanel below the status card (shown after "Check availability"): the
     "Explain availability" button, the "Simulate API failure" checkbox, and the text under the
     label "Generated explanation (mock), not a booking decision" (or "Fallback explanation (model
     unavailable / timed out / answer rejected), not a booking decision"), plus "The booking status
     above is the decision. This text only explains it." The status card (VerdictCard) is unchanged.

Verification I ran: npx vitest run -> 24 passed (24), the Week 10 suite unchanged; npm run
typecheck, npm run lint, npm run build -> no errors. A smoke run of explainAvailability with
mockAdapter for all six codes returned source "model" (the mock passes its own output check).
Tests E1-E9 for explain.ts are not written yet (Part 5).
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

The decisions below are mine. I inspected the change before accepting it: `booking.ts` and `App.tsx`
in `git diff -- week-11/app/src` (every hunk read; in `booking.ts` only codes were attached to the
existing conditions), and the new, untracked `explain.ts` in full. Nothing was modified or rejected.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/booking.ts` | `REASON_CODES`, `availabilityReason`; `findViolations` returns `{ code, message }`; `canBook` = `availabilityReason(...) === 'available'` | accept | I compared the diff line by line: every comparison (`0 <= start && start < end && end <= 1440`, `start > now`, `end - start > 120`, `blocked`, `start < b.end && end > b.start`) and the early return are unchanged; only codes were attached. All 24 Week 10 tests still pass (F1) |
| `app/src/explain.ts` | new: contract types, `validateInput`, `validateOutput`, `fallbackExplanation`, `mockAdapter`, `failingAdapter`, `explainAvailability` with a 2000 ms timeout | accept | Matches the contract of §3.2: field names as specified, adapter not called on invalid input, the result's `isAvailable` copied from the input, no network or key. To be covered by E1–E9 in Part 5 |
| `app/src/App.tsx` | Explain button, "Simulate API failure" checkbox, `ExplanationPanel` with the *generated* label; the decision passed in from `canBook` / `availabilityReason` | accept | The status card is untouched and the panel is separate (F5); the page never reads a status from the explanation; no `fetch`, no provider SDK, no `VITE_` variable (X4, X5) |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | `mockAdapter` (plus `failingAdapter` for "Simulate API failure") |
| The timeout (milliseconds) | 2000 (`DEFAULT_TIMEOUT_MS`) |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | no |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: (paste here)
```

```text
B: (paste here)
```

```text
C: (paste here)
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
(paste here)
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | | | | |
| B | | | | |
| C | | | | |

### 5.4 The one I chose

**Chosen:** A / B / C

<!-- Why, from the table above. Then confirm it is in explain.ts as SYSTEM_INSTRUCTION. -->

---

## 6. Task 5 — tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | | | | |
| E2 | overlap | | | | |
| E3 | blocked room | | | | |
| E4 | invalid time | | | | |
| E5 | past time | | | | |
| E6 | empty input | | | | |
| E7 | long input | | | | |
| E8 | timeout | | | | |
| E9 | simulated API failure | | | | |
| UI | the UI never changes the deterministic decision | | | | |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
(paste here)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | |
| `evidence/explain-fallback.png` | |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

<!-- Write below this line -->

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
(paste here)
```

The reviewer's answer, pasted unedited:

```text
(paste here)
```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | | | | | | | |
| V2 | | | | | | | |
| V3 | | | | | | | |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

<!-- Write below this line -->

---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
(paste here)
```

### 8.4 Ready for demonstration?

**Ready:** yes / no

**What remains unresolved:**

<!-- Write below this line -->

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI generated, what you
     verified, and what you changed. Name at least one finding ID (V1...) and one test ID (E1...).
     Worthless: "AI helped me build the feature faster and the review was useful."
     Worth everything: "Bolt wrote explain.ts and put a fetch to the OpenAI API in App.tsx with a
     VITE_ key; I rejected that file and kept the mock (X4). The reviewer's V3, 'prompt injection
     through roomLabel', was unsupported: the label comes from a fixed list. E8 failed at first
     because the timeout was never armed; V1 was confirmed by a test that failed before the fix." -->

<!-- Write your reflection below this line -->

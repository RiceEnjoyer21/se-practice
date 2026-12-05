# Week 12 — Lab report

**Name:** Abylaikhan
**Group:** Monday, 16:00-19:00
**Date:** 5 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | aafc92d |
| Code-based stack (language, framework, test runner) | TypeScript, React 18 + Vite 5, Vitest 3.2.4 |
| Low-code builder | Google Sheets (formulas, data validation and checkboxes; personal Google account, free) |
| Assistant (tool) | Claude Code (VS Code extension) |
| Its exact model (with its version, or `not displayed`) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer (Windows 11, Node 22.14.0, npm 11.6.2) |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 0b34796 (the `week-12` branch point; `app/` taken unchanged from `week-11` at 4bdfe1a) |
| The availability function (file and name) | `app/src/booking.ts`: `findViolations` (the rules), exposed as `availabilityReason`, `canBook` and `evaluateAvailability` |
| The booking data the page holds now | `SAMPLE_ROOMS` in `app/src/App.tsx`: four fictional rooms; Engineering 101 has 09:00-10:00 and 12:00-13:00, Science Lab A 10:00-11:00, Library Study Room 14:00-15:00 and 16:00-17:00, Auditorium B (blocked) 10:00-11:00. No Room A-101, no B1 10:00-11:00 / B2 14:00-15:00 yet |
| The behaviour I expect, in one sentence | For a selected room, a start and an **end** time and a current time, the page shows Available or Unavailable with the reason messages (codes `invalid_time` … `overlap` exist in `booking.ts` but only messages are displayed), and never changes the bookings |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
$ cd week-12/app && npm install && npx vitest run

 RUN  v3.2.4 C:/Users/LOQ/Desktop/SWE/se-practice/week-12/app

 ✓ src/booking.test.ts (24 tests) 16ms
 ✓ src/explain.test.ts (13 tests) 110ms

 Test Files  2 passed (2)
      Tests  37 passed (37)
   Start at  19:46:48
   Duration  1.43s (transform 107ms, setup 0ms, collect 160ms, tests 127ms, environment 0ms, prepare 1.92s)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

`evidence/baseline.png`: the Week 11 page unchanged, at 1280 px, run with `npm run dev`. Room
Engineering 101 selected, current time 09:00, start 10:00, end 11:00: the verdict card says
**Available**, the room card lists its two existing bookings (09:00-10:00 and 12:00-13:00), and the
*Explain availability* panel from Week 11 is still there. The page asks for an end time, not a
duration, and shows no reason code, which is what Part 3 changes.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->

As a student, I want to enter a future start time and a duration for Room A-101 and see at once
whether it is Available or Unavailable, with the reason code and a clear message, so that I can
pick a free slot without changing anyone's existing booking.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `now` time field (default 09:00) and `start` time field; rule 2 in `validation.ts`: `start <= now` gives `past_time`, message "Choose a start time later than now." | `now` cell `Check!B5` (09:00) and `start` cell `Check!B2`; the IFS formula's 2nd branch: `B2<=B5` gives `past_time` and the same message |
| SC2 | Duration must be greater than zero and at most 120 minutes. | `durationMinutes` number field; rule 1 (not a whole number, <= 0, or end after 24:00) gives `invalid_time`, rule 3 (> 120) gives `too_long`, in `validation.ts` | `durationMinutes` cell `Check!B3`; IFS branch 1 (`NOT(ISNUMBER)`, `<>INT`, `<=0`, end > 24:00) gives `invalid_time`, branch 3 (`>120`) gives `too_long` |
| SC3 | Overlapping bookings are unavailable. | rule 5 in `availability.ts`: `start < b.end && end > b.start` over B1, B2 gives `overlap`, message names the booking ("Overlaps the booking 10:00-11:00."); touching is allowed | IFS branch 5: `COUNTIFS(Bookings!B:B,"<"&end, Bookings!C:C,">"&start)>0` gives `overlap`; strict `<` / `>` so touching is allowed |
| SC4 | Blocked room is unavailable. | `roomBlocked` checkbox (default off); rule 4 gives `room_blocked`, "Room A-101 is blocked." | `roomBlocked` checkbox cell `Check!B4`; IFS branch 4 gives `room_blocked`, same message |
| SC5 | Display a clear decision without changing existing bookings. | the result card shows Available / Unavailable, the `reasonCode` and the `message`; the bookings list B1, B2 is a frozen constant, the check never writes to it (T8 and a unit test) | `isAvailable` / `reasonCode` / `message` are formula cells `Check!B7:B9`; B1, B2 live on the separate `Bookings` sheet, which the formulas only read (protected range) |
| SC6 | Invalid input receives understandable feedback. | every invalid input (empty, `abc`, `-5`, 0, 121, past start) gives its reason code and a plain sentence, shown as text, never as HTML | the same IFS returns a sentence for every code in `Check!B9`; data validation on `B3` warns on non-numbers, and the formula still answers `invalid_time` |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | a time `HH:MM`, the same day | `<input type="time">` labelled Start time | `Check!B2`, a time cell (format HH:MM), data validation: time |
| `durationMinutes` | a whole number of minutes (1-120 is valid) | `<input type="number" step="1">` labelled Duration (minutes); the raw text is validated, not trusted | `Check!B3`, a number cell, data validation: whole number (warning, not reject) |
| `roomBlocked` | yes / no | checkbox Room blocked (off = no) | `Check!B4`, a checkbox (FALSE = no) |
| `now` | a time `HH:MM` (09:00 in the tests) | `<input type="time">` Current time, default 09:00 (not the device clock) | `Check!B5`, a time cell typed as 09:00 (not `NOW()`) |
| `bookings` | the fixed list B1 10:00-11:00, B2 14:00-15:00, never changed by a check | `BOOKINGS` constant (frozen) in `app/src/bookings.ts`, listed read-only on the page | sheet `Bookings`, rows B1 and B2 (id, start, end), protected, only read by formulas |
| `isAvailable` | true / false | shown as "Available" / "Unavailable" plus `isAvailable: true/false` | `Check!B7` formula, TRUE / FALSE |
| `reasonCode` | one of `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available` | shown as code text in the result card | `Check!B8` formula (the IFS) |
| `message` | the sentence the student sees | plain text in the result card (React text node, no `innerHTML`) | `Check!B9` formula, one sentence per code |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->

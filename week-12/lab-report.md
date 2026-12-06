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
| Validation | `src/validation.ts`, `validateRequest()` | rules 1-3 of README §3.3 in order: parses the raw `start`, `now` and `durationMinutes` text; returns `invalid_time` (not a time, not a whole number, <= 0, end after 24:00), then `past_time` (start not after now), then `too_long` (> 120), or a valid request in minutes |
| Availability calculation | `src/availability.ts`, `checkAvailability()` | calls `validateRequest`, then rules 4-6: `room_blocked`, `overlap` (`start < b.end && end > b.start`, touching allowed), `available`; returns `{ isAvailable, reasonCode, message }`; only reads `BOOKINGS` (frozen, in `src/contract.ts`) |
| UI display | `src/App.tsx`, `App`, `ResultCard`, `BookingsCard` | the four inputs, the Check button, the result card (Available/Unavailable, `message`, `isAvailable`, `reasonCode`) and the read-only B1/B2 list; no rule lives here; all text rendered as React text nodes |

### 4.2 How to run it

```text
cd week-12/app
npm install
npm run dev        # the page at http://localhost:5173/
npm test           # vitest run: 66 tests (29 new for the Week 12 contract)
npm run lint
npm run typecheck
npm run build
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my Smart Campus project in week-12/app (React + TypeScript, Vite, Vitest), using the contract in week-12/README.md §3. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

Sent to Claude Code (VS Code extension) in the same session that set up Parts 0-2, so it had
`week-12/README.md` §3 open; the prompt points to it instead of pasting it again.

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Files (all in week-12/app/src):
- contract.ts (new): Room A-101, BOOKINGS = B1 10:00-11:00 and B2 14:00-15:00 (Object.freeze on the
  list and each booking), DEFAULT_NOW 09:00, the six REASON_CODES in rule order, the CheckInput /
  CheckResult types (start, durationMinutes, roomBlocked, now, bookings -> isAvailable, reasonCode,
  message), toMinutes / formatMinutes.
- validation.ts (new): validateRequest - rule 1 invalid_time (start or now not HH:MM; duration not a
  whole number written with digits, or <= 0; end after 24:00), rule 2 past_time (start <= now),
  rule 3 too_long (> 120). The duration arrives as raw text and is parsed with /^-?\d+$/, so "abc",
  "1.5", "1e2" and "<img ...>" are invalid_time.
- availability.ts (new): checkAvailability - runs validation, then rule 4 room_blocked, rule 5
  overlap (start < b.end && end > b.start, so 13:00 + 60 touching B2 is available), rule 6
  available. Pure; only reads the bookings.
- App.tsx (rewritten): display only. Start (time), duration (number), now (time, default 09:00, no
  device clock), roomBlocked checkbox, Check button; a result card with Available/Unavailable, the
  message, isAvailable and reasonCode; B1/B2 listed read-only. One column under md, two above.
  The Week 11 room selector and Explain panel are gone from the page.
- availability.test.ts (new): T1-T8, rule order, edges (start == now, 120/121, touching B1 and B2,
  end at 24:00), hostile durations, the three parts. 29 tests.
- AGENTS.md: project description updated to the three parts.

Run (real output): npx vitest run -> 3 files, 66 passed (24 booking + 13 explain + 29 new);
lint, typecheck and build clean.

Found while running T1-T8 on the page in headless Chrome: T4 (0), T5 (121) and "-5" showed no
result at all. The number input had min=1 max=120, so the browser's own constraint validation
blocked the submit and the contract's invalid_time / too_long never appeared. The unit tests did
not catch it because they call checkAvailability directly. Fixed with noValidate on the form;
re-run on the page: all eight cases give the expected code.

Limitations:
- One room, one day, two fixed bookings; times are minutes of the same day, no dates or time zones.
- "now" is an input, not the clock (as the contract asks), so the page trusts whatever is typed.
- A type="number" field hands an empty string to the code for "abc" or "<img ...>" (the browser
  drops non-numeric text), so on the page those reach the rule as "", not as the raw text; the
  unit tests cover the raw strings.
- No component tests: the page itself was checked by scripted runs in a browser, not by Vitest.
- booking.ts / explain.ts (Week 10-11, start + end) and their 37 tests stay in the project so the
  existing suite still runs; the page no longer imports them, so there are two rule sets in src/.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `src/contract.ts` | new: B1/B2 frozen, six codes, input/output types, time helpers | accept | data and codes match README §3.1-3.3 letter for letter. The contract (§3.3 above) named `bookings.ts`; the data ended up in `contract.ts` with the types, same content |
| `src/validation.ts` | new: rules 1-3 | accept | order and conditions checked line by line against §3.3; `start <= now` is past (SC1), 0 and non-integers are `invalid_time`, 121 is `too_long` |
| `src/availability.ts` | new: rules 4-6 | accept | overlap is strict `<` / `>`, so touching is allowed (T7); bookings only read |
| `src/App.tsx` | rewritten: start + duration form, result card with the three outputs, read-only bookings | modify | first version had `min`/`max` on the duration field, so the browser blocked T4, T5 and `-5` before our rules ran; `noValidate` added on the form, then all eight cases re-run on the page |
| `src/availability.test.ts` | new: 29 tests, T1-T8 and edges | accept | each expected value checked against §3.5; ran them myself (66 passed) |
| `AGENTS.md` | project description updated to the new files | accept | documentation only; matches the code |
| `src/booking.ts`, `src/explain.ts` and their tests | not changed, no longer used by the page | accept | kept so the 37 existing tests still run (README Part 3.5: the existing suite must still pass) |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

`evidence/code-desktop.png` (1280 px wide): T1 - start 11:30, 60 min, now 09:00, not blocked; the form
on the left, on the right the green card *Available*, "Room A-101 is available 11:30-12:30.",
`isAvailable true`, `reasonCode available`, and the read-only list B1 10:00-11:00, B2 14:00-15:00.
`evidence/code-narrow.png` (390 px, phone width): T2 - 10:30, 60 min; everything in one column, the
red card *Unavailable*, "Overlaps the booking 10:00-11:00.", `isAvailable false`, `reasonCode overlap`,
no horizontal scrolling. Both were taken with headless Chrome at those widths. For narrow screens the
grid is one column below `md` (768 px) and the start/duration pair stacks below `sm` (640 px).

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets (web), file *Smart Campus A-101 checker* (named *Новая таблица* until the export), sheets `Check` and `Bookings` |
| Plan (must be a free one: say so) | free: a personal Google account, no Google Workspace subscription, nothing paid |
| Built-in AI used (`no`, or `yes` and for what) | no: the Gemini side panel was not used. The formulas were drafted by Claude Code (the Task 3 assistant) in chat and typed and fixed in the sheet by me; disclosed in `AI_USAGE.md` |
| Export (what is in `lowcode/`) | `smart-campus-a101-checker.xlsx` (File → Download → .xlsx: both sheets with their formulas), `check.csv` and `bookings.csv` (File → Download → .csv, one per sheet, values only) |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | `Check!B2`, a cell formatted as time `HH:mm` (Format → Number → custom date and time) |
| Duration control | `Check!B3`, a number cell with a data-validation rule *number between 1 and 120*, **show a warning** (not reject, so 0, 121 and hostile text still reach the formula) |
| Room-status control | `Check!B4`, a checkbox (Insert → Checkbox): unticked = FALSE = no |
| Current-time control | `Check!B5`, typed as `9:00` (not `NOW()`), helper `D5` = minutes |
| Bookings data (where B1 and B2 live) | sheet `Bookings`, rows 2-3: `B1 10:00 11:00` and `B2 14:00 15:00`, helper columns D (startMin), E (endMin), F (label); the sheet is protected (only the owner may edit) and the `Check` formulas only read it |
| Availability workflow (the rules, in order) | one nested `IF` in `Check!B8`: 1 `invalid_time` (start or duration not a number; duration not whole, <= 0, or end after 1440) → 2 `past_time` (startMin <= nowMin) → 3 `too_long` (> 120) → 4 `room_blocked` (B4 = TRUE) → 5 `overlap` (any booking with start < its end and end > its start) → 6 `available`. `B7` = isAvailable, `B9` = message from the code |
| Expressions or scripts (paste each one) | see the block below this table |

The expressions, as exported in `lowcode/smart-campus-a101-checker.xlsx` (the sheet runs in a Russian
locale, so in the browser they show as `ЕСЛИ`, `СУММПРОИЗВ` …; the export writes the English names):

```text
Bookings!D2  =ROUND(B2*1440,0)          Bookings!E2  =ROUND(C2*1440,0)      (rows 2-3)
Bookings!F2  =TEXT(B2,"hh:mm")&"-"&TEXT(C2,"hh:mm")                         (rows 2-3)

Check!D2  startMin  =IF(ISNUMBER(B2),ROUND(B2*1440,0),"")
Check!D3  endMin    =IF(AND(ISNUMBER(D2),ISNUMBER(B3)),D2+B3,"")
Check!D5  nowMin    =ROUND(B5*1440,0)

Check!B7  isAvailable  =B8="available"

Check!B8  reasonCode
=IF(OR(NOT(ISNUMBER(D2)),NOT(ISNUMBER(B3))),"invalid_time",
 IF(OR(B3<>INT(B3),B3<=0,D3>1440),"invalid_time",
 IF(D2<=D5,"past_time",
 IF(B3>120,"too_long",
 IF(B4=TRUE,"room_blocked",
 IF(SUMPRODUCT((Bookings!D2:D3<D3)*(Bookings!E2:E3>D2))>0,"overlap",
 "available"))))))

Check!B9  message
=IF(B8="invalid_time","Enter a duration from 1 to 120 minutes.",
 IF(B8="past_time","Choose a start time later than now.",
 IF(B8="too_long","A booking can last at most 120 minutes.",
 IF(B8="room_blocked","Room A-101 is blocked.",
 IF(B8="overlap","Overlaps the booking "&INDEX(FILTER(Bookings!F2:F3,Bookings!D2:D3<D3,Bookings!E2:E3>D2),1)&".",
 "Room A-101 is available "&TEXT(D2/1440,"hh:mm")&"-"&TEXT(D3/1440,"hh:mm")&".")))))
```

The type test comes first on its own because `OR` evaluates every argument: `"abc"<>INT("abc")` would
turn the cell into an error instead of `invalid_time`. Times are turned into whole minutes so that
13:00 + 60 min equals 14:00 exactly (T7). The overlap uses `SUMPRODUCT`: a first version with
`COUNTIFS(Bookings!D2:D3,"<"&D3,Bookings!E2:E3,">"&D2)` returned 0 here, so T2 came back `available`.

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| a start-time field that only accepts a time (the code build's `<input type="time">`) | a cell cannot be limited to times without rejecting input: `13:00:00 AM` was stored as text and the formula answered `invalid_time` (`evidence/lowcode-t7-text-input.png`); changing the format did not convert it, the cell had to be cleared and retyped. I kept the time format on `B2` and wrote the limitation down |
| a decision only when the student presses *Check* | none in a sheet: the outputs recalculate on every edit, so the decision is always "live"; acceptable, because the bookings are not changed by it (T8) |
| the message `Overlaps the booking 10:00-11:00.` in any spreadsheet program | it uses `FILTER`, a Google Sheets function: in the `.xlsx` export `B9` became `IFERROR(__xludf.DUMMYFUNCTION(...), "Room A-101 is available 11:30-12:30.")`, i.e. Excel would show the cached T1 text forever. Works in Google Sheets only; recorded under portability |
| reading the request as raw text, like the code build | data validation can only warn; I chose *show a warning* so that 0, 121 and hostile text still reach the formula (T4, T5, §8) |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

None of the eight results is mocked: every observed value in §6 was produced by the formulas in the
sheet and is on a screenshot. What is not a real app: the "page" is the `Check` sheet itself (no form
in front of it, no Check button), the bookings are two typed rows, and `now` is a typed 09:00, as the
contract asks. Anyone who can edit the sheet could also edit the formulas.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

Code-based: each case typed into the running page (`npm run dev`, Chrome) through its own fields and
the *Check* button, by a script driving headless Chrome, and read back from the result card; the 29
unit tests in `src/availability.test.ts` check the same eight cases on the functions. Low-code: each
case typed into `Check!B2:B5` of the sheet by me, read from `B7:B9`, with a screenshot each.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available, `isAvailable true`, `available`, "Room A-101 is available 11:30-12:30." | PASS | TRUE · `available` · "Room A-101 is available 11:30-12:30." (`lowcode-t1.png`) | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable, `false`, `overlap`, "Overlaps the booking 10:00-11:00." | PASS | FALSE · `overlap` · "Overlaps the booking 10:00-11:00." (`lowcode-t2.png`) | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable, `false`, `room_blocked`, "Room A-101 is blocked." | PASS | FALSE · `room_blocked` · "Room A-101 is blocked." (`lowcode-t3.png`) | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable, `false`, `invalid_time`, "Enter a duration from 1 to 120 minutes." (first page run: no result at all, the browser's min/max blocked the submit; fixed, §4.4) | PASS | FALSE · `invalid_time` · "Enter a duration from 1 to 120 minutes." (`lowcode-t4.png`) | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable, `false`, `too_long`, "A booking can last at most 120 minutes." (same first-run defect as T4, fixed) | PASS | FALSE · `too_long` · "A booking can last at most 120 minutes." (`lowcode-t5.png`) | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable, `false`, `past_time`, "Choose a start time later than now." | PASS | FALSE · `past_time` · "Choose a start time later than now." (`lowcode-t6.png`) | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available, `true`, `available`, "Room A-101 is available 13:00-14:00." | PASS | TRUE · `available` · "Room A-101 is available 13:00-14:00." (`lowcode-t7.png`). First try: `B2` held the text `13:00:00 AM`, result `invalid_time` (`lowcode-t7-text-input.png`); retyped as a time | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | the list still shows B1 10:00-11:00 and B2 14:00-15:00 after T1-T7 (and `BOOKINGS` is frozen, unit test T8) | PASS | sheet `Bookings` still has exactly rows B1 10:00-11:00 and B2 14:00-15:00, nothing appended (`lowcode-t8-bookings.png`) | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 5 | 5 |
| Implementation | 2 | 12 |
| Debugging | 1 | 24 |
| Testing | 2 | 19 |

How these were taken, honestly:

- **Low-code.** Setup + implementation was timed with a stopwatch in one sitting: **17 min 24 s**
  (night of 5-6 December). The split 5 + 12 is reconstructed: the first screenshot of the sheet
  (empty `Bookings` header) is from 01:18, the working T1 from 01:30. Debugging and testing were
  **not** stopwatch-timed; they are reconstructed from the times the screenshots were taken on
  6 December: 13:11-13:30 debugging (19), 13:30-13:54 tests and hostile inputs (24), of which about
  5 minutes were debugging again (T7's text start cell, adding data validation), so 24 and 19.
- **Code-based.** Implementation, debugging and testing come from terminal timestamps (`date` at
  14:07, the first `vitest` run at 14:08:20, the fix and the re-run on the page at 14:09, the final
  run at 14:10:05, screenshots by 14:11). The assistant wrote the code, so these are minutes of an
  AI agent, not of me typing. Setup (Part 0: `git mv`, `npm install` ~20 s, the baseline run) was not
  timed; 5 is an estimate.

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 1 |

Low-code's unresolved defect: the start cell accepts any text without a warning, and a time typed as
text (`13:00:00 AM`) silently becomes `invalid_time` (`evidence/lowcode-t7-text-input.png`). The code
build's defect (the browser's min/max blocking T4/T5) was fixed and re-tested, so it is not counted.

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | a diff in git (`git diff`, a pull request on GitHub), plus `npm test` (66 tests), lint and typecheck before a commit | no diff: I open the cell and read the formula; *File → Version history* shows who edited and when, but not as a reviewable line-by-line change, and nothing runs T1-T8 automatically |
| How it is exported | it already is files: `week-12/app/` (source, `package.json`, lock file); `npm run build` gives a static `dist/` | *File → Download* `.xlsx` / `.csv` by hand; the `.xlsx` loses the Google-only `FILTER` (B9 becomes `__xludf.DUMMYFUNCTION` with a cached value), the `.csv` holds values only, no formulas |
| How it is version-controlled | git, the `week-12` branch, one commit per part | Google's version history inside the file, on Google's servers; the repository only gets a snapshot (`lowcode/`) when I download one |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Low-code setup + implementation took 17 min 24 s by stopwatch; the code build's implementation took about 2 minutes by terminal timestamps (written by the assistant, not by me) | measured |
| Both builds pass 8/8 of T1-T8 (§6, with screenshots and a script run on the page) | measured |
| Low-code debugging took about 24 minutes against about 1 minute for the code build (the low-code side is reconstructed from screenshot times, not stopwatch-timed, so it counts as a guess) | impression |
| The `.xlsx` export rewrote `Check!B9` as `IFERROR(__xludf.DUMMYFUNCTION(...), "Room A-101 is available 11:30-12:30.")` | measured |
| The spreadsheet felt quicker to start, but most of its time went into problems a code editor would have shown at once (locale separators, values pasted instead of formulas, a wrong sheet name) | impression |
| The code build will be easier to change safely later, because its tests run on every change and the sheet's do not | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | how each build parses the duration and how the message reaches the screen; `grep` for `innerHTML` / `dangerouslySetInnerHTML` in `app/src`; `abc`, `-5`, `<img src=x onerror=alert(1)>` as duration | ok | ok | code: `validation.ts` accepts only `/^-?\d+$/`, everything else is `invalid_time`; the message is a React text node, grep finds no `innerHTML`; 8 hostile strings in `availability.test.ts` pass. Sheets: a cell value is never rendered as HTML; the formula's type test answers `invalid_time`; data validation (1-120, warning) marks the cell red (`lowcode-hostile-*-validation.png`). Weaker in Sheets: the start cell takes any text (§5.3) |
| Permissions and public sharing | who can open or edit each build | ok | ok | code: runs only on `localhost` from my repository, nothing deployed. Sheets: *Share* says **Restricted**, only the owner; `Bookings` protected, owner only (`lowcode-sharing.png`, owner row cut out for privacy) |
| Secrets | any key or token in the page, the sheet or a screenshot | ok | ok | `grep` for `sk-`, `api_key`, `token`, `password`, `secret` in `src/`, `index.html`, `.bolt/`: nothing; the checker's A2 scan for key-like strings over `app/` and `lowcode/`; the sheet has no scripts, no add-ons, no API key; the screenshots show no account name or e-mail |
| Connector access | which data sources each build connects to, and with whose rights | n/a | ok | code: n/a - no network calls, no backend, the data is a constant in `contract.ts`. Sheets: no connectors, no `IMPORTRANGE`, no Apps Script, no add-ons; the formulas read only the `Bookings` sheet of the same file, under my own account |
| Dependency and platform updates (SCA) | `npm audit` and `npm audit --omit=dev` in `week-12/app`; who patches Google Sheets | issue | n/a | code: `npm audit` reports **24 vulnerabilities (2 low, 7 moderate, 12 high, 3 critical)**, all in dev tooling (vite, vitest, rollup, tinypool, yaml …); `npm audit --omit=dev`: **found 0 vulnerabilities**, so nothing vulnerable ships to the browser. Not fixed in this lab (`npm audit fix` would change the toolchain). Sheets: n/a - no dependencies of mine; Google patches the platform, and I cannot see or audit it |
| Safe manual runtime checks (DAST) | the three hostile durations typed into my own running builds: the page on `localhost` and my own sheet | ok | ok | code page: `abc` and `<img …>` become `""` in a number field → `invalid_time`; `-5` → `invalid_time`; no `<img>` element appeared in the page (0 found), no alert. Sheets: all three → `FALSE · invalid_time`, shown as plain text, nothing executed (`lowcode-hostile-*-validation.png`); first run was before validation was added, same result (no screenshot kept) |

**Only my own builds and my own account were tested:** yes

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

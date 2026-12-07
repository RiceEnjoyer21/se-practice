# SIS #06 — Report

**Name:** Abylaikhan Orynbassar
**Group:** 
**Date:** 2026-12-07

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Club Event Seat Booker: members of a student club reserve seats for one club event with a fixed capacity of 20 |
| The feature (one line) | Book 1 to 4 seats under a nickname, reject invalid input, duplicate nicknames and requests larger than the seats left |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript (plain HTML + CSS + JS, no framework, no dependencies); Node.js only for a small self-check script |
| Low-code platform and plan | Google Sheets (formulas + data validation), free Google account |
| Assistant (tool) | Claude Code (VS Code extension) |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5) |
| Environment (OS, browser, editor, runtime versions) | Windows 11 Home 10.0.26300; Google Chrome; VS Code; Node.js v22.14.0; Python 3.13.2 |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

The user is a member of a small student club (for example, a board-games club) who wants to come to
the next club evening. The organizer has one room with exactly 20 seats. Today seats are booked in a
group chat, so the organizer counts messages by hand, people book twice, someone asks for ten seats
for friends, and the room ends up overbooked.

The feature is **seat booking for one event**. A member types a nickname and the number of seats
(1 to 4) and presses *Book*. If the request is valid and enough seats are left, the booking is saved,
a confirmation with the number of seats left is shown, and the counter goes down. If the input is
invalid, the nickname already has a booking, or there are not enough seats, the user sees a clear
message and nothing changes.

In scope: the nickname and seat validation, the 1-4 seat limit, one booking per nickname
(case-insensitive), the capacity limit of 20, the seats-left counter, the error messages, and the
list of accepted bookings for the current session.

Out of scope: user accounts and login, real names or student IDs (only fictional nicknames are used),
cancelling or editing a booking, several events, payments, e-mail notifications, and storage on a
server. The code-based version keeps its data in the page memory only.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | With 20 seats left, nickname `Aida` and seats `2` shows *Booked 2 seat(s) for Aida. Seats left: 18*, the counter shows 18 and Aida appears in the booking list | normal | T1, T2 |
| AC2 | Seats that are not a whole number from 1 to 4 (`0`, `5`, `2.5`, `abc`, empty) show *Choose 1 to 4 seats.*; the counter and the list do not change | invalid input | T3, T4 |
| AC3 | A nickname that is empty, shorter than 2 or longer than 20 characters, or contains anything but letters, digits and spaces shows *Enter a nickname of 2-20 letters or digits.*; nothing changes | invalid input | T5 |
| AC4 | A second booking for a nickname that already has one (same name in any letter case) shows *This nickname already has a booking.*; the first booking stays as it was | failure | T6 |
| AC5 | A request for more seats than are left shows *Not enough seats: only N left.* (N = seats left, also 0 when the event is full); the counter does not change | failure | T7, T8 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `nickname`: text; leading and trailing spaces are trimmed; after trimming 2-20 characters, only letters, digits and single spaces. `seats`: text typed by the user that must be a whole number from 1 to 4 (no decimals, no signs, no letters). State: `capacity` = 20 (fixed), `seatsLeft` (starts at 20), the list of accepted bookings (nickname, seats). |
| Outputs | On success: the message *Booked N seat(s) for NICKNAME. Seats left: X*, the seats-left counter updated to X, and a new row (nickname, seats) in the booking list. On rejection: exactly one error message (below), counter and list unchanged. |
| Rules | Checked in this order, the first failing rule wins: R1 the nickname is valid; R2 seats is a whole number 1-4; R3 no existing booking has the same nickname (compared trimmed and case-insensitive); R4 seats <= seatsLeft. If all pass: seatsLeft = seatsLeft - seats and the booking is stored. A rejected request never changes the state. |
| Error feedback | R1: *Enter a nickname of 2-20 letters or digits.* R2: *Choose 1 to 4 seats.* R3: *This nickname already has a booking.* R4: *Not enough seats: only N left.* (N = current seatsLeft) |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | seatsLeft 20; nickname `Aida`, seats `2` | Booked 2 seat(s) for Aida. Seats left: 18 |
| 2 | seatsLeft 18, Aida booked; nickname `aida`, seats `1` | This nickname already has a booking. (seatsLeft stays 18) |
| 3 | seatsLeft 20; nickname `Bek`, seats `5` | Choose 1 to 4 seats. (seatsLeft stays 20) |
| 4 | seatsLeft 3; nickname `Zed`, seats `4` | Not enough seats: only 3 left. (seatsLeft stays 3) |
| 5 | seatsLeft 20; nickname `A`, seats `1` | Enter a nickname of 2-20 letters or digits. (seatsLeft stays 20) |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validate.js`: `validateNickname`, `validateSeats` | Rules R1 and R2: trims the nickname and checks 2-20 letters/digits/single spaces; checks that seats is a whole number 1-4. Returns `{ ok, value }` or `{ ok: false, error }`, no DOM, no state |
| Core logic | `code/logic.js`: `createEvent`, `book` | Rules R3 and R4: case-insensitive duplicate check, capacity check, then returns a NEW state with seatsLeft reduced and the booking added; a rejected request returns the old state unchanged |
| User-facing output | `code/ui.js`: `formatResult`, `render` | Turns a result into the exact contract message, draws the counter, the message and the booking list with `textContent` only (no `innerHTML`) |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
start index.html
node selfcheck.js
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

- `evidence/code-booked.png`: the page in Chrome after T1 (`Aida`, `2`): green message *Booked 2 seat(s)
  for Aida. Seats left: 18*, counter 18, Aida in the booking list.
- `evidence/code-errors.png`: the page after a rejected request (T6 duplicate `aida`): red message
  *This nickname already has a booking.*, counter unchanged.
- `evidence/code-selfcheck.png`: the terminal output of `node selfcheck.js` for T1-T8.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Asked Claude Code to implement the contract of section 2.3 in plain HTML/JS with validation, logic and output in three separate files, plus a Node script that runs the T1-T8 inputs | The structure is required by Task 2, and a script lets me re-run all eight cases after every fix |
| 2 | decision | Plain JavaScript with no framework and no npm packages | The feature is one form; no dependencies means nothing to install for the grader and nothing for SCA to flag |
| 3 | decision | Messages live only in `ui.js`; `validate.js` and `logic.js` return error codes | Keeps the output separate from the logic, so the texts can change without touching the rules |
| 4 | decision | State only in page memory (no localStorage, no server) | Matches the scope in section 2.1; persistence is listed as out of scope |
| 5 | edit | Checked the generated code against the contract line by line and ran `node selfcheck.js`; compared every printed message with section 2.3 | I do not accept the AI output without running it against my own test cases |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets (one spreadsheet, sheet `Bookings`) |
| Plan (`free` and its name) | free Google account |
| Built-in AI used? (`no` / `yes`: what it generated) | no (Gemini in Sheets was not used; the formulas were drafted with Claude Code, see section 11) |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `lowcode/seat-booker.xlsx` (Excel export; the Sheets-only formulas are wrapped in `__xludf.DUMMYFUNCTION`), `lowcode/bookings.csv` (values of the empty sheet: the layout), `lowcode/configuration.md` (every formula and cell as text) |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | One row per request in sheet `Bookings`: column A `Nickname`, column B `Seats`, typed by the user in order |
| Rules | R1-R4 as one nested `IF` in column D, in the contract order; R3 checks only accepted rows above the current one, R4 uses seats left before the current row |
| Outputs | Column D shows the exact contract message; I2 `Seats left` = capacity minus the sum of column E; K:L lists accepted bookings with `FILTER`; green/red conditional formatting on D |
| Sample data | The fictional nicknames of section 2.3 and T1-T8 (`Aida`, `Bek`, `Cara`, `U1`-`U5`...); capacity 20 in I1 |
| Expressions | `TRIM`, `LEN`, `REGEXMATCH` (explicit letter list, see `lowcode/configuration.md`, and `^[0-9]+$`), `TO_TEXT`, `VALUE`, `COUNTIFS` (duplicate), `SUM` (seats left), `LET`, `FILTER`; full text in `lowcode/configuration.md` |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| A sheet has no "Book" button or submit event: every row is recalculated live, there is no single request that can be accepted or rejected | Each request is a new row; a row's result depends only on the rows above it, so the order of rows plays the role of the order of clicks |
| A rejected row stays visible in the sheet (it cannot "change nothing" by disappearing) | Rejected rows get 0 in `Booked seats`, so they do not change the counter or the booking list; the counter and list are the state |
| Built-in Data validation rejects input with its own message, not the contract's | Not used for A and B; the contract messages come from the formula in D instead |
| Sheets turns a typed `2.5` into a number and `abc` into text | `TO_TEXT` + `REGEXMATCH("^[0-9]+$")` treats both the same way as the code version |
| Sheets' regex engine rejects Unicode classes: `REGEXMATCH` with `\p{L}` returned *not a regular expression* (#REF!) | Listed the allowed letters explicitly (Latin, Russian Cyrillic, Kazakh letters, 0-9). Difference: the code version accepts letters of any alphabet (e.g. Greek), the low-code version only these |
| The Excel export is not a working copy: `LET` and `FILTER` formulas are exported as `__xludf.DUMMYFUNCTION(...)` with a cached value, so the rules do not run in Excel | None inside the platform; the formula text is kept in `lowcode/configuration.md`, and the sheet itself stays the only working version |
| No real version history in git: the export is a binary `.xlsx` | `configuration.md` keeps every formula as text, so changes show in `git diff` |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

- **Different interaction (not simulated):** there is no form and no Book button; the user types a
  request as a new row. A "double click" (T6) is modelled as typing the same request in two rows.
- **Fresh event per test:** resetting the event means deleting rows A2:B100 by hand. This is a manual
  reset step, not part of the feature.
- **Concurrency is not handled:** two people editing the sheet at once could both type rows; there
  is no locking. Not tested.
- Nothing in the low-code version is mocked: every result in column D is produced by the formulas.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | Fresh event (20 left). `Aida`, `2` | Booked 2 seat(s) for Aida. Seats left: 18 | `Booked 2 seat(s) for Aida. Seats left: 18`, counter 18 | PASS | D2 `Booked 2 seat(s) for Aida. Seats left: 18`, I2 = 18, K2:L2 `Aida 2` (`evidence/lowcode-booked.png`) | PASS |
| T2 | boundary | Fresh event. `Bek`, `1`; then `Cara`, `4` | Both accepted: Seats left: 19, then Seats left: 15 | `Booked 1 seat(s) for Bek. Seats left: 19`, then `Booked 4 seat(s) for Cara. Seats left: 15` | PASS | D2 `Booked 1 seat(s) for Bek. Seats left: 19`, D3 `Booked 4 seat(s) for Cara. Seats left: 15`, I2 = 15 (`evidence/lowcode-t2.png`) | PASS |
| T3 | boundary | Fresh event. `Dana`, `0`; then `Dana`, `5` | Both rejected: Choose 1 to 4 seats. Seats left stays 20 | `Choose 1 to 4 seats.` twice, seatsLeft=20 | PASS | D2 and D3 both `Choose 1 to 4 seats.`, E = 0, I2 = 20, list empty (`evidence/lowcode-t3.png`) | PASS |
| T4 | invalid | Fresh event. `Erik` with seats `2.5`, then `abc`, then empty | Each rejected: Choose 1 to 4 seats. Seats left stays 20 | `Choose 1 to 4 seats.` for all three, seatsLeft=20 | PASS | D2 (`2.5`, stored as a number), D3 (`2,5`, kept as text), D4 (`abc`), D5 (empty) all `Choose 1 to 4 seats.`, E = 0, I2 = 20 (`evidence/lowcode-t4.png`) | PASS |
| T5 | invalid | Fresh event. Seats `1` with nickname empty, then `A`, then `<b>x</b>`, then 21 letters `ABCDEFGHIJKLMNOPQRSTU` | Each rejected: Enter a nickname of 2-20 letters or digits. Seats left stays 20; the tag is never rendered as HTML | `Enter a nickname of 2-20 letters or digits.` for all four, seatsLeft=20, tag shown as text | PASS | D2-D5 all `Enter a nickname of 2-20 letters or digits.`, E = 0, I2 = 20; `<b>x</b>` shown as plain text in A4/C4, not as bold HTML (`evidence/lowcode-t5.png`) | PASS |
| T6 | repeated | Fresh event. `Aida`, `2`; then `aida`, `1` (also: pressing Book twice for the same request) | First accepted (18 left); second: This nickname already has a booking. Seats left stays 18, one Aida row in the list | `Booked ... Seats left: 18`, then `This nickname already has a booking.` for `aida` and for a second `Aida`; seatsLeft=18, one Aida row | PASS | D2 `Booked 2 seat(s) for Aida. Seats left: 18`; D3 (`aida`) and D4 (`Aida` again) `This nickname already has a booking.`; I2 = 18, one Aida row in K:L (`evidence/lowcode-t6.png`) | PASS |
| T7 | error | Book `U1`..`U4` with 4 seats each and `U5` with 1 (3 left); then `Zed`, `4` | Not enough seats: only 3 left. Seats left stays 3, Zed not in the list | `Not enough seats: only 3 left.`, seatsLeft=3, Zed not in list | PASS | U1-U5 booked (D6 `... Seats left: 3`); D7 `Not enough seats: only 3 left.`, I2 = 3, Zed not in K:L (`evidence/lowcode-t7.png`) | PASS |
| T8 | error | Event full (20 booked, e.g. U1..U5 with 4 each); then `Late`, `1` | Not enough seats: only 0 left. Seats left stays 0 | `Not enough seats: only 0 left.`, seatsLeft=0 | PASS | U1-U5 booked (D6 `... Seats left: 0`); D7 `Not enough seats: only 0 left.`, I2 = 0 (`evidence/lowcode-t8.png`) | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

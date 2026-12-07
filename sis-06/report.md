Може# SIS #06 — Report

**Name:** Abylaikhan Orynbassar
**Group:** Monday, 16:00-19:00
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

The review ran in a **new** Claude Code session (VS Code extension, claude-opus-5-5), separate from
the session that wrote the code, in **Plan mode**, where the assistant cannot edit files. The working
tree was clean before the review (last commit `a983e71`). The assistant had read access to the whole
repository and was pointed at `sis-06/code/` and `sis-06/report.md` (sections 2.3 and 5). It ran
`node selfcheck.js` and `node -e` calls that only print results. `git status` after the review:
`nothing to commit, working tree clean`.

What you sent, exactly:

```text
Perform an independent, read-only code review of the files in `sis-06/code/`: `validate.js`, `logic.js`, `ui.js`, `index.html`, and `selfcheck.js`.

**Important:** Do not edit, create, delete, or otherwise modify any files. Your task is strictly limited to inspecting the code and reporting potential issues. Do not attempt to fix anything.

Use `sis-06/report.md` as the reference:
- Section 2.3 describes the requirements and expected behavior.
- Section 5 contains the test cases that the implementation must satisfy.

Evaluate the code across these five dimensions:

1. **Correctness** — compliance with the specified requirements and expected behavior.
2. **Security** — vulnerabilities, unsafe operations, and potential attack vectors.
3. **Maintainability** — code structure, readability, complexity, and possible technical debt.
4. **Testing** — test coverage, missing scenarios, and weaknesses in the existing checks.
5. **Failure handling** — error management, edge cases, unexpected inputs, and recovery behavior.

For every issue you identify, provide:
- A clear description of the problem.
- The exact file name and line number.
- An explanation of why it matters and what consequences it may cause.
- Concrete steps to reproduce the issue or verify that it exists.

Distinguish confirmed defects from potential concerns. Do not report speculative issues as established facts. If you find no problems in a particular area, explicitly state that.

When the review is complete, provide the entire report in your response without making any changes to the repository.

Finally, run `git status` and report its output to confirm that the working tree remains unchanged.
```

The answer, pasted unedited (every line indented by two spaces only so that its own `## 1.`-style headings are not read as this report's sections; no word changed):

````text
  # Code review of `sis-06/code/`

  All eight test cases (T1–T8) from report §5 produce exactly the expected messages and state, so the code meets its main requirements. The review found five confirmed issues and some potential concerns. None of them breaks a test case. The two most important:
  - **No real test:** `selfcheck.js` prints results but never checks them, and always exits with code 0, so it can't catch a regression (C8).
  - **Lookalike nicknames:** a nickname that only looks like an existing one can still be booked (C4).

  The review was read-only. I ran `node selfcheck.js` and some `node -e` checks that only call the functions and print the results. I did not modify any files.

  **Labels:** **Confirmed** = I reproduced the behaviour and it differs from §2.3 or is a clear weakness. **Potential** = real behaviour, but whether it's a defect depends on how §2.3 is read, or it needs conditions that don't exist in the code today.

  ---

  ## 1. Correctness

  **Baseline (confirmed):** the R1→R2→R3→R4 order is correct (`logic.js:16-29`). All four error texts and the success text match §2.3 exactly (`ui.js:6-16`). A rejected request returns the state it was given (`logic.js:17,20,24,28`).

  **C1 — Confirmed: length is counted in UTF-16 units, not characters** (`validate.js:13`)
  - **Problem:** `value.length` counts UTF-16 code units. Characters outside the Basic Multilingual Plane, such as `𝐀` (U+1D400, a letter), count as 2.
  - **Why it matters:** §2.3 says "2-20 characters". A one-character nickname is accepted, and a valid 11-character nickname is rejected.
  - **Reproduce:**
    - `validateNickname("\u{1D400}")` returns `{ok:true}` (its `length` is 2).
    - `validateNickname("\u{1D400}".repeat(11))` returns `BAD_NICKNAME`.
  - **Severity:** low, because it only affects unusual characters.

  **C2 — Confirmed (depends on reading the spec): `\p{N}` accepts characters that aren't digits** (`validate.js:9`)
  - **Problem:** `\p{N}` includes superscripts, Roman numerals and fractions, not just decimal digits.
  - **Why it matters:** §2.3 allows "only letters, digits". Nicknames like `²²`, `ⅫⅫ` and `½½` are accepted.
  - **Reproduce:** `validateNickname("\u00BD\u00BD")` returns `{ok:true,value:"½½"}`.
  - **Fix:** use `\p{Nd}` if "digit" means a decimal digit.

  **C3 — Confirmed: letters written with combining marks are rejected** (`validate.js:9`)
  - **Problem:** the pattern does not include `\p{M}`. Any script that needs combining marks is rejected, and so is a decomposed `é` (e + U+0301).
  - **Why it matters:** report §4.3 says the code version "accepts letters of any alphabet". That claim is only partly true.
  - **Reproduce:**
    - Hindi: `validateNickname("हिन्दी")` returns `BAD_NICKNAME`.
    - Decomposed é: `validateNickname("Rene\u0301e")` returns `BAD_NICKNAME`.
    - Precomposed `"Renée"` is accepted.
  - **Note:** this is a mismatch between the report and the code, not a broken test case.

  **P1 — Potential: seats accepts leading zeros and surrounding whitespace** (`validate.js:20-21`)
  - **Behaviour:** `"01"`, `"0004"` and `"00000000000000000000001"` are accepted as 1, 4 and 1. `" 2 "` and `"2\n"` are trimmed and accepted.
  - **Why it's only potential:** §2.3 says "whole number from 1 to 4 (no decimals, no signs, no letters)" and says nothing about leading zeros or trimming seats. Signs, exponents and full-width digits are correctly rejected.
  - **Reproduce:** `validateSeats("0004")` returns `{ok:true,value:4}`.
  - **To settle it:** write the decision into §2.3.

  **P2 — Potential: the case-insensitive check uses `toLowerCase()`** (`logic.js:22-23`)
  - **Behaviour:** `toLowerCase()` is not full Unicode case folding and does not normalise.
    - `İstanbul` and `istanbul` are both accepted, because `"İ".toLowerCase()` is `"i̇"` (i + combining dot).
    - `Straße` and `STRASSE` are both accepted.
  - **Why it's only potential:** whether these count as "the same name" is a judgement call. It's an edge case and doesn't break any test case.

  ## 2. Security

  **Baseline (confirmed, no issue):**
  - There are no injection sinks. User data reaches the DOM only through `textContent` (`ui.js:30`, `ui.js:36`). There is no `innerHTML`, `eval` or `document.write`.
  - The pattern in `validate.js:9` rejects `<b>x</b>` before it gets anywhere. Bidi override and zero-width characters are rejected too, because they are format characters (`\p{Cf}`).
  - There are no secrets, no network calls, no storage and no dependencies.

  **C4 — Confirmed: lookalike nicknames get past the duplicate check** (`logic.js:22-23`, `validate.js:9`)
  - **Problem:** `Аida` with a Cyrillic `А` (U+0410) is a different string from `Aida`, so both are accepted. They look identical in the list.
  - **Why it matters:**
    - Someone can impersonate an existing member in the booking list.
    - It weakens the "one booking per nickname" rule (R3), because one person can take extra seats under copies of the same name.
  - **Reproduce:**
    1. `book(createEvent(), "Aida", "2")`
    2. Then `book(state, "\u0410ida", "2")` returns `ok:true`, `"Booked 2 seat(s) for Аida. Seats left: 16"`.
  - **Note:** §2.3 doesn't forbid this. It is a misuse risk, not a contract violation.

  **P3 — Potential: no defence-in-depth headers or input limits** (`index.html:3-6`, `index.html:26`, `index.html:29`)
  - **Behaviour:** there is no Content-Security-Policy, and the inputs have no `maxlength`.
  - **Why it's only potential:** no attack works today. These would only add protection if someone later adds an `innerHTML`.

  ## 3. Maintainability

  **C5 — Confirmed: implicit global variables** (`logic.js:4-7`)
  - **Problem:** `({ validateNickname, validateSeats } = require(...))` assigns to variables that were never declared. In sloppy mode this creates properties on `globalThis`.
  - **Why it matters:** in strict mode or an ES module, this line throws a `ReferenceError`. It also leaks the two functions into the global scope.
  - **Reproduce:** after `require("./logic.js")`, `typeof globalThis.validateNickname` returns `"function"`.

  **P4 — Potential: browser/Node detection relies on `typeof module`** (`logic.js:4`, `logic.js:40`, `validate.js:31`, `ui.js:54-58`)
  - **Behaviour:** the files decide "browser or Node" by checking whether a global named `module` exists.
  - **Why it's only potential:** in a browser, an element with `id="module"` would create `window.module`. `logic.js` would then call `require`, which doesn't exist there. Also, `ui.js` registers its startup code only in the `else` branch (`ui.js:56-57`), so the page would never start. `index.html` has no such element today.
  - **Verify:** search `index.html` for `id="module"`; there are no matches.

  **Also worth noting (not defects):**
  - The browser version depends on all three scripts sharing global scope and loading in the order of `index.html:39-41`.
  - The submit handler uses `form.reset` and form named-element access (`ui.js:46`, `ui.js:49`). This breaks if an input is ever given a name like `reset`.

  The structure itself is good: validation, logic and output are clearly separated, and the logic is pure.

  ## 4. Testing

  **C6 — Confirmed: `selfcheck.js` has no assertions** (`selfcheck.js:6-10`, whole file)
  - **Problem:** it prints what the code returns and never compares it with the expected result. It exits with code 0 whatever the output.
  - **Why it matters:** a regression would not be caught. The PASS verdicts in §5 come from a person comparing the output by eye.
  - **Reproduce:** run `node selfcheck.js; echo $?`. It prints `exit=0`, and would still do so if a message changed.

  **C7 — Confirmed: setup failures in T7/T8 go unnoticed** (`selfcheck.js:12-15`)
  - **Problem:** `fill()` throws away each `ok`/`error` result.
  - **Why it matters:** if one of the U1–U5 setup bookings were rejected, T7/T8 would test from the wrong starting state, and nothing would show it.
  - **Verify:** read `selfcheck.js:13`. The result of `book(...)` is used only for `.state`.

  **C8 — Confirmed: missing scenarios and untested UI code**
  - **Nickname boundaries:** exactly 2 and exactly 20 characters are not tested; only 1 and 21 are. The same goes for spaces inside the name (`Ai  da`), whitespace trimming and non-Latin names.
  - **Seats inputs:** `-1`, `+2`, `01` and `" 2 "` are not tested.
  - **UI code:** `render`, `start` and the form handler (`ui.js:22-52`) are never run by any test.
    - T5's claim that the tag is "shown as text" and T6's double click are not checked by the script. The script calls `book()` twice instead of clicking twice.
    - These claims rest only on the screenshots in `evidence/`.

  ## 5. Failure handling

  **P5 — Potential: no checks on the state passed in** (`logic.js:11`, `logic.js:15-29`)
  - **Behaviour:** `createEvent` accepts any capacity, and `book` assumes the state is well formed:
    - `createEvent(-5)` returns `seatsLeft:-5`.
    - `book(createEvent("x"), "Aida", "1")` returns `ok:true` with `seatsLeft` set to `NaN`.
    - `book(null, …)` and `book({seatsLeft:20}, …)` throw a `TypeError`.
  - **Why it's only potential:** the page always calls `createEvent()` with the fixed capacity of 20, so users can't reach these cases. They only matter if the module is reused.

  **P6 — Potential: no error handling in the submit handler** (`ui.js:44-50`, `ui.js:23-26`)
  - **Behaviour:** there is no `try/catch`, and the `getElementById` results are never checked for `null`.
  - **Why it's only potential:** if an element ID changed or `book` threw, the click would silently do nothing and the previous message would stay. The current HTML has every ID the code uses, so this can't happen today.

  **Handled correctly:**
  - Unknown error codes fall back to a safe message: `formatResult({ok:false,error:"X"})` returns "Something went wrong. Nothing was booked." (`ui.js:17-18`).
  - `null` and `undefined` inputs are converted to `""` safely (`validate.js:12`, `validate.js:20`).
  - Double submits can't race, because the handler runs synchronously.

  ---

  ## `git status` (run after the review)

  ```
  On branch sis-06
  nothing to commit, working tree clean
  ```
````

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | C1: nickname length counted in UTF-16 units, so `𝐀` (1 char) passes and 11 x `𝐀` fails | correctness | Opened `code/validate.js:13`; ran `validateNickname("\u{1D400}")` and `.repeat(11)` with `node -e` | confirmed | `code/validate.js:13` uses `value.length`: output `{"ok":true,"value":"𝐀"} len 2`, and `{"ok":false,"error":"BAD_NICKNAME"}` for 11 letters; contradicts "2-20 characters" in 2.3 |
| 2 | C2: `\p{N}` accepts `½½`, `²²` as digits | correctness | Opened `code/validate.js:9`; ran `validateNickname("½½")` and `("²²")` | confirmed | `code/validate.js:9`: both return `ok:true`; 2.3 says "letters, digits" |
| 3 | C4: lookalike nickname (`Аida` with Cyrillic А) passes the duplicate check | security | Ran `book(Aida, 2)` then `book("\u0410ida", 2)` with `node -e` | confirmed | `code/logic.js:22-23`: second booking accepted, seatsLeft 16, two "Aida" rows that look identical. Not a contract violation (2.3 compares strings), but a misuse risk for R3 |
| 4 | C5: implicit globals in the Node branch of `logic.js` | maintainability | Opened `code/logic.js:6`; ran `typeof globalThis.validateNickname` after `require` | confirmed | `code/logic.js:6` assigns undeclared names; output `function`. Would throw in strict mode |
| 5 | C6: `selfcheck.js` has no assertions and always exits 0 | testing | Ran `node selfcheck.js > /dev/null; echo $?` | confirmed | `code/selfcheck.js`: exit code `0`; it only prints, so a changed message would not be caught. My code verdicts for T1-T8 were compared by eye |
| 6 | P4: an element with `id="module"` would break the browser/Node detection | maintainability | Searched `code/index.html` for `id="module"` (0 matches); did not build a page to try it | plausible / unverified | Not reproducible with the current page; not tested in a browser |
| 7 | P5: `book` trusts the state: `createEvent("x")` gives seatsLeft NaN, `book(null)` throws | failure handling | Ran `book(createEvent("x"), "Aida", "1")` and `book(null, ...)` | confirmed | `code/logic.js:11-15`: output `true NaN` and `TypeError`. Not reachable from the page (capacity fixed at 20), so low impact |
| 8 | C3: letters with combining marks (Hindi, decomposed é) are rejected | correctness | Ran `validateNickname("हिन्दी")` and `("Rene\u0301e")` | confirmed | `code/validate.js:9`: both `BAD_NICKNAME`; my 4.3 wording "accepts letters of any alphabet" is too broad |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:**

`validateNickname` compared `value.length`, which counts UTF-16 code units, so a letter outside the
Basic Multilingual Plane counted as two characters: a one-letter nickname `𝐀` was accepted and a
valid 11-letter one was rejected, against the "2-20 characters" rule of section 2.3. It now counts
code points with `[...value].length`. The regular expression and the messages are unchanged.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/validate.js b/sis-06/code/validate.js
index 82d7361..cc2cb64 100644
--- a/sis-06/code/validate.js
+++ b/sis-06/code/validate.js
@@ -10,7 +10,9 @@ const NICK_PATTERN = /^[\p{L}\p{N}]+(?: [\p{L}\p{N}]+)*$/u;
 
 function validateNickname(raw) {
   const value = String(raw ?? "").trim();
-  if (value.length < NICK_MIN || value.length > NICK_MAX || !NICK_PATTERN.test(value)) {
+  // count characters (code points), not UTF-16 units: "𝐀" is one character, not two
+  const length = [...value].length;
+  if (length < NICK_MIN || length > NICK_MAX || !NICK_PATTERN.test(value)) {
     return { ok: false, error: "BAD_NICKNAME" };
   }
   return { ok: true, value };
```

The re-test (the real output, or the T-cases run again and their results):

```text
$ node -e "...validateNickname with 1, 2, 11, 20, 21 x U+1D400..."
 1 x 𝐀 -> ok: false
 2 x 𝐀 -> ok: true
11 x 𝐀 -> ok: true
20 x 𝐀 -> ok: true
21 x 𝐀 -> ok: false
$ node selfcheck.js   (T1-T8 again)
T1 normal
  "Aida", "2" -> Booked 2 seat(s) for Aida. Seats left: 18 [seatsLeft=18]
T2 boundary
  "Bek", "1" -> Booked 1 seat(s) for Bek. Seats left: 19 [seatsLeft=19]
  "Cara", "4" -> Booked 4 seat(s) for Cara. Seats left: 15 [seatsLeft=15]
T3 boundary
  "Dana", "0" -> Choose 1 to 4 seats. [seatsLeft=20]
  "Dana", "5" -> Choose 1 to 4 seats. [seatsLeft=20]
T4 invalid
  "Erik", "2.5" -> Choose 1 to 4 seats. [seatsLeft=20]
  "Erik", "abc" -> Choose 1 to 4 seats. [seatsLeft=20]
  "Erik", "" -> Choose 1 to 4 seats. [seatsLeft=20]
T5 invalid
  "", "1" -> Enter a nickname of 2-20 letters or digits. [seatsLeft=20]
  "A", "1" -> Enter a nickname of 2-20 letters or digits. [seatsLeft=20]
  "<b>x</b>", "1" -> Enter a nickname of 2-20 letters or digits. [seatsLeft=20]
  "ABCDEFGHIJKLMNOPQRSTU", "1" -> Enter a nickname of 2-20 letters or digits. [seatsLeft=20]
T6 repeated
  "Aida", "2" -> Booked 2 seat(s) for Aida. Seats left: 18 [seatsLeft=18]
  "aida", "1" -> This nickname already has a booking. [seatsLeft=18]
  "Aida", "2" -> This nickname already has a booking. [seatsLeft=18]
  bookings: [{"nickname":"Aida","seats":2}]
T7 error
  "Zed", "4" -> Not enough seats: only 3 left. [seatsLeft=3]
  Zed in list: false
T8 error
  "Late", "1" -> Not enough seats: only 0 left. [seatsLeft=0]
```

Result: 1 x `𝐀` is now rejected, 2, 11 and 20 are accepted, 21 is rejected; T1-T8 print the same
results as before the fix (still PASS).

### 6.4 The second fix

**Finding:** #5

**What I changed, and why:**

`selfcheck.js` only printed what the code returned and always exited with code 0, so a changed
message or a wrong counter would go unnoticed unless I read every line by eye. Now every call is
compared with the expected message and seatsLeft from section 5, every case prints PASS or FAIL, the
setup bookings of T7/T8 must all be accepted (the reviewer's C7), and the script exits with code 1
when anything does not match. No production file (`validate.js`, `logic.js`, `ui.js`) was changed.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/selfcheck.js b/sis-06/code/selfcheck.js
index b1eb7d8..39d1d63 100644
--- a/sis-06/code/selfcheck.js
+++ b/sis-06/code/selfcheck.js
@@ -1,50 +1,91 @@
-// selfcheck.js - runs the T1-T8 inputs from report.md section 5 through logic + output
-// and prints what the implementation actually returns. Run: node selfcheck.js
+// selfcheck.js - runs the T1-T8 inputs from report.md section 5 through logic + output,
+// compares every message and seatsLeft with the expected result, prints PASS/FAIL per case
+// and exits with code 1 if any check fails. Run: node selfcheck.js
 const { createEvent, book } = require("./logic.js");
 const { formatResult } = require("./ui.js");
 
-function run(state, nick, seats) {
+let failures = 0;
+let caseFailed = false;
+
+function check(label, actual, expected) {
+  if (actual !== expected) {
+    caseFailed = true;
+    console.log(`  MISMATCH ${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
+  }
+}
+
+function run(state, nick, seats, expectedMessage, expectedLeft) {
   const r = book(state, nick, seats);
-  console.log(`  ${JSON.stringify(nick)}, ${JSON.stringify(seats)} -> ${formatResult(r)} [seatsLeft=${r.state.seatsLeft}]`);
+  const message = formatResult(r);
+  console.log(`  ${JSON.stringify(nick)}, ${JSON.stringify(seats)} -> ${message} [seatsLeft=${r.state.seatsLeft}]`);
+  check(`message for ${JSON.stringify(nick)}`, message, expectedMessage);
+  check(`seatsLeft after ${JSON.stringify(nick)}`, r.state.seatsLeft, expectedLeft);
   return r.state;
 }
 
+// setup bookings for T7/T8: every one of them must be accepted, or the case starts from a wrong state
 function fill(state, list) {
-  for (const [n, s] of list) state = book(state, n, s).state;
+  for (const [n, s] of list) {
+    const r = book(state, n, s);
+    check(`setup booking ${n}`, r.ok, true);
+    state = r.state;
+  }
   return state;
 }
 
-let s;
-console.log("T1 normal");
-run(createEvent(), "Aida", "2");
+function testCase(id, body) {
+  caseFailed = false;
+  console.log(id);
+  body();
+  console.log(`  => ${caseFailed ? "FAIL" : "PASS"}`);
+  if (caseFailed) failures += 1;
+}
+
+const SEATS_MSG = "Choose 1 to 4 seats.";
+const NICK_MSG = "Enter a nickname of 2-20 letters or digits.";
+const DUP_MSG = "This nickname already has a booking.";
+
+testCase("T1 normal", () => {
+  run(createEvent(), "Aida", "2", "Booked 2 seat(s) for Aida. Seats left: 18", 18);
+});
+
+testCase("T2 boundary", () => {
+  const s = run(createEvent(), "Bek", "1", "Booked 1 seat(s) for Bek. Seats left: 19", 19);
+  run(s, "Cara", "4", "Booked 4 seat(s) for Cara. Seats left: 15", 15);
+});
 
-console.log("T2 boundary");
-s = run(createEvent(), "Bek", "1");
-run(s, "Cara", "4");
+testCase("T3 boundary", () => {
+  const s = run(createEvent(), "Dana", "0", SEATS_MSG, 20);
+  run(s, "Dana", "5", SEATS_MSG, 20);
+});
 
-console.log("T3 boundary");
-s = run(createEvent(), "Dana", "0");
-run(s, "Dana", "5");
+testCase("T4 invalid", () => {
+  let s = createEvent();
+  for (const v of ["2.5", "abc", ""]) s = run(s, "Erik", v, SEATS_MSG, 20);
+});
 
-console.log("T4 invalid");
-s = createEvent();
-for (const v of ["2.5", "abc", ""]) s = run(s, "Erik", v);
+testCase("T5 invalid", () => {
+  let s = createEvent();
+  for (const v of ["", "A", "<b>x</b>", "ABCDEFGHIJKLMNOPQRSTU"]) s = run(s, v, "1", NICK_MSG, 20);
+});
 
-console.log("T5 invalid");
-s = createEvent();
-for (const v of ["", "A", "<b>x</b>", "ABCDEFGHIJKLMNOPQRSTU"]) s = run(s, v, "1");
+testCase("T6 repeated", () => {
+  let s = run(createEvent(), "Aida", "2", "Booked 2 seat(s) for Aida. Seats left: 18", 18);
+  s = run(s, "aida", "1", DUP_MSG, 18);
+  s = run(s, "Aida", "2", DUP_MSG, 18);
+  check("number of bookings", s.bookings.length, 1);
+});
 
-console.log("T6 repeated");
-s = run(createEvent(), "Aida", "2");
-s = run(s, "aida", "1");
-s = run(s, "Aida", "2");
-console.log(`  bookings: ${JSON.stringify(s.bookings)}`);
+testCase("T7 error", () => {
+  let s = fill(createEvent(), [["U1", "4"], ["U2", "4"], ["U3", "4"], ["U4", "4"], ["U5", "1"]]);
+  s = run(s, "Zed", "4", "Not enough seats: only 3 left.", 3);
+  check("Zed in list", s.bookings.some((b) => b.nickname === "Zed"), false);
+});
 
-console.log("T7 error");
-s = fill(createEvent(), [["U1", "4"], ["U2", "4"], ["U3", "4"], ["U4", "4"], ["U5", "1"]]);
-s = run(s, "Zed", "4");
-console.log(`  Zed in list: ${s.bookings.some((b) => b.nickname === "Zed")}`);
+testCase("T8 error", () => {
+  const s = fill(createEvent(), [["U1", "4"], ["U2", "4"], ["U3", "4"], ["U4", "4"], ["U5", "4"]]);
+  run(s, "Late", "1", "Not enough seats: only 0 left.", 0);
+});
 
-console.log("T8 error");
-s = fill(createEvent(), [["U1", "4"], ["U2", "4"], ["U3", "4"], ["U4", "4"], ["U5", "4"]]);
-run(s, "Late", "1");
+console.log(`\n${8 - failures}/8 cases PASS`);
+process.exitCode = failures === 0 ? 0 : 1;
```

The re-test (the real output, or the T-cases run again and their results):

```text
$ node selfcheck.js; echo "exit code: $?"
T1 normal
  "Aida", "2" -> Booked 2 seat(s) for Aida. Seats left: 18 [seatsLeft=18]
  => PASS
T2 boundary
  "Bek", "1" -> Booked 1 seat(s) for Bek. Seats left: 19 [seatsLeft=19]
  "Cara", "4" -> Booked 4 seat(s) for Cara. Seats left: 15 [seatsLeft=15]
  => PASS
T3 boundary
  "Dana", "0" -> Choose 1 to 4 seats. [seatsLeft=20]
  "Dana", "5" -> Choose 1 to 4 seats. [seatsLeft=20]
  => PASS
T4 invalid
  "Erik", "2.5" -> Choose 1 to 4 seats. [seatsLeft=20]
  "Erik", "abc" -> Choose 1 to 4 seats. [seatsLeft=20]
  "Erik", "" -> Choose 1 to 4 seats. [seatsLeft=20]
  => PASS
T5 invalid
  "", "1" -> Enter a nickname of 2-20 letters or digits. [seatsLeft=20]
  "A", "1" -> Enter a nickname of 2-20 letters or digits. [seatsLeft=20]
  "<b>x</b>", "1" -> Enter a nickname of 2-20 letters or digits. [seatsLeft=20]
  "ABCDEFGHIJKLMNOPQRSTU", "1" -> Enter a nickname of 2-20 letters or digits. [seatsLeft=20]
  => PASS
T6 repeated
  "Aida", "2" -> Booked 2 seat(s) for Aida. Seats left: 18 [seatsLeft=18]
  "aida", "1" -> This nickname already has a booking. [seatsLeft=18]
  "Aida", "2" -> This nickname already has a booking. [seatsLeft=18]
  => PASS
T7 error
  "Zed", "4" -> Not enough seats: only 3 left. [seatsLeft=3]
  => PASS
T8 error
  "Late", "1" -> Not enough seats: only 0 left. [seatsLeft=0]
  => PASS

8/8 cases PASS
exit code: 0

$ node -e "<formatResult of ui.js replaced in memory so NOT_ENOUGH prints No seats.>; require(\"./selfcheck.js\")" | grep -E "^T|MISMATCH|=>|cases"
T1 normal
  => PASS
T2 boundary
  => PASS
T3 boundary
  => PASS
T4 invalid
  => PASS
T5 invalid
  => PASS
T6 repeated
  => PASS
T7 error
  MISMATCH message for "Zed": expected "Not enough seats: only 3 left.", got "No seats."
  => FAIL
T8 error
  MISMATCH message for "Late": expected "Not enough seats: only 0 left.", got "No seats."
  => FAIL
6/8 cases PASS
exit code: 1
```

Result: on the real code all eight cases PASS with exit code 0. To prove that the check now catches a
regression, the second run replaces `formatResult` in memory only (no file changed) so that the
"not enough seats" message differs: T7 and T8 are reported as FAIL and the exit code is 1.

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | The seats-left counter and the booking list (who got which seats), the booking rules themselves (R1-R4: in Sheets they are editable formulas), the fairness of "one booking per nickname" |
| Trust boundaries | Code: between the text a member types into the two inputs and `validate.js`; everything after validation runs in the same browser tab and is trusted. Low-code: between whoever has edit access to the spreadsheet and the sheet; an editor can type inputs AND change formulas, the counter or the capacity cell |
| Attack surfaces | Code: the `nickname` and `seats` inputs and the message/list rendering. Low-code: cells A and B, every formula cell (C, D, E, I1, I2, K, L), the sharing settings of the spreadsheet, and the `.xlsx`/`.csv` exports |
| Likely misuse | A member books more than 4 seats by using lookalike or slightly different nicknames (finding 3: `Аida` with Cyrillic А); HTML/script typed into the nickname to get it rendered; in Sheets an editor overwrites a result or the capacity cell, or deletes rows so the counter goes back up; sharing the sheet "anyone with the link" so strangers can edit |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | `code/validate.js` (allow-list pattern, length 2-20, seats `^\d+$` 1-4) and `code/ui.js` (output only via `textContent`); the D formula in Sheets | ok | Hostile inputs (below, 7.3 DAST) are all rejected with the contract message and seatsLeft stays 20; a 100 000-character nickname and a 100 000-digit seats value are rejected in 1 ms. Lookalike nicknames still pass (finding 3), recorded as a residual risk |
| Injection or XSS | Searched `code/` for `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `new Function`; checked how `<b>x</b>` and `<script>` are shown | ok | 0 matches (only the comment in `ui.js:2`); user text is written with `textContent` in `ui.js:30` and `ui.js:36`; `<script>alert(1)</script>` is rejected by R1; in Sheets `<b>x</b>` is shown as plain text (T5, `evidence/lowcode-t5.png`) |
| Permissions | Who can change the rules and the state in each version | issue | Code: the state lives in one browser tab; a user can only change it through the form (no server, nothing shared). Low-code: anyone with edit access can overwrite a formula in D/E or the capacity in I1, or delete rows to free seats; no protected ranges are configured. Today only the owner has access, so the risk appears as soon as the sheet is shared for editing |
| Public sharing | The Google Sheets "Share" dialog; the code version is not deployed anywhere | ok | General access: Restricted (only the owner); not published to the web; the code version runs only from `file://` on my machine |
| Secrets | `code/`, `lowcode/`, the Sheets file: keys, tokens, passwords, personal data | ok | No API keys or network calls (`fetch` / `XMLHttpRequest`: 0 matches); the checker's C2 key scan passes; only fictional nicknames (Aida, Bek, U1...) are used |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Reading the source code without running it, looking for dangerous patterns such as HTML sinks, `eval` or string-built queries | `grep -nE "innerHTML\|outerHTML\|insertAdjacentHTML\|document\.write\|eval\(\|new Function\|localStorage\|fetch\(\|XMLHttpRequest" *.js *.html` in `code/`, plus reading `ui.js` for every place user text reaches the page | 0 matches; all 4 DOM writes in `ui.js` (lines 23, 24, 30, 36) use `textContent`. The AI review (finding 4, implicit globals in `logic.js:6`) is the only code-quality issue found this way |
| DAST | Running my own app and feeding it hostile or extreme input to see what it actually does | `node -e` through `book` + `formatResult`: `<script>alert(1)</script>`, `<img src=x onerror=alert(1)>`, seats `-1`, `1e1`, `9999999999999999999999`, a 100 000-char nickname, a 100 000-digit seats value, a right-to-left override `Ai‮da`, `=HYPERLINK("x")`; in the browser and in Sheets: `<b>x</b>` (T5) | Every hostile input rejected with the right contract message, seatsLeft unchanged, each in <= 1 ms; `<b>x</b>` shown as text, never as HTML, on both sides. Only my own page and my own spreadsheet were tested |
| SCA | Checking the third-party libraries a project depends on for known vulnerabilities | Looked for `package.json` / lock files and external `<script src>`; Google Sheets is a hosted service with nothing installed | n/a: no third-party dependencies (`package.json` does not exist; `index.html` loads only its own three scripts), so `npm audit` has nothing to audit |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

**Implementation session** (Claude Code in VS Code, claude-opus-5-5, auto mode): it could read every
file of my `se-practice` working folder, run shell commands (node, python, git status/diff) and create
and edit files there. It could not commit or push: I did every commit myself after reading the diff,
and it never had access to my Google account, so the spreadsheet was built by me by hand.
**Review session**: a new session in Plan mode: read and run only, no edits; `git status` was clean
afterwards.

**Prompt injection:** the feature itself has no LLM, so a nickname typed by a user never reaches a
model. The exposure is on the development side: the assistant reads `report.md`, code comments,
screenshots and anything I paste (for example the review answer or a CSV export), so instructions
hidden in such text could steer it. Mitigations: the review ran read-only, I compared every
generated change with `git diff` before committing, and no secrets exist in the folder it can read.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 5 | 5 |
| Implementation | 6 | 6 |
| Debugging | 5 | 6 |
| Testing | 10 | 10 |

These are **my estimates, written down after the work**, not stopwatch measurements: each phase took
about 5-6 minutes and testing about 10. Low-code debugging is the one I remember as longer: the formula
split into rows when pasted, `{C\E}` array syntax and `\p{L}` failed, and the formulas were not filled
down to row 3 (visible in the T2 run).

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | Section 5: both sides PASS on T1-T8; code side re-run automatically by `node selfcheck.js` (8/8, exit code 0 after fix 2) |
| Customization | Any rule, message or layout can be changed; Unicode letter classes available | Limited to what formulas can express: no submit button, no Unicode classes, no array literal in my locale | Code: fix 1 was a 2-line change in `validate.js`. Sheets: `\p{L}` rejected as *not a regular expression*, so the letter list had to be typed out (section 4.3); a request is a row, not a click |
| Maintainability | Three files with one job each, 2 automated checks per call in `selfcheck.js` | One ~600-character nested `IF` copied into 99 rows of column D | Code: validation / logic / output in `validate.js` / `logic.js` / `ui.js` (section 3.1). Sheets: a formula change must be pasted and filled down again; forgetting that left row 3 empty during T2 |
| Security controls | Allow-list validation, output via `textContent`, state only changeable through the form | Same validation in the formula, but no protection of rules or state | Code: SAST 0 dangerous sinks (7.3). Sheets: any editor can overwrite D/E/I1 or delete rows; no protected ranges (7.2 Permissions: issue); sharing kept Restricted |
| Portability / versioning | Plain text in git; runs in any browser and in Node | Lives in Google's service; export loses the rules | Code: both fixes are visible as `git diff` in 6.3-6.4. Sheets: `.xlsx` export wraps `LET`/`FILTER` in `__xludf.DUMMYFUNCTION` (no recalculation in Excel), formulas tracked only by hand in `lowcode/configuration.md` |
| Cost | $0 | $0 | Code: no dependencies, no hosting, runs from `file://`. Sheets: free Google account, nothing paid |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

I selected the code-based implementation because it provides more flexibility and control over the feature. Both implementations passed all eight test cases, but the code-based version is easier to customize, maintain and extend. Its validation, core logic and user interface are separated into three files, which makes changes easier to manage. It also supports Unicode letter classes without manually listing every alphabet. The low-code version is simpler to start with, but its nested formulas are harder to maintain, and the exported Excel file does not preserve all functionality. Both approaches cost $0, but for this particular feature, the code-based solution is more reliable and suitable for future improvements.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Findings 1 (length in UTF-16 units), 2 (`\p{N}` accepts `½`), 3 (lookalike nicknames), 4 (implicit globals in `logic.js`), 5 (`selfcheck.js` had no assertions), 7 (`book` trusts its state), 8 (combining marks rejected). Finding 6 stays plausible. None of them broke T1-T8 |
| Fixes | Finding 1: length counted in code points (`validate.js`, 6.3). Finding 5: `selfcheck.js` compares every message and seatsLeft and exits 1 on mismatch (6.4). T1-T8 still 8/8 PASS |
| Remaining limitations | Findings 2, 4, 7, 8 not fixed; state is in page memory and lost on reload; no cancel/edit; the low-code version accepts only Latin, Cyrillic and Kazakh letters while the code accepts any `\p{L}`; in Sheets a request is a row, not a form submit |
| Residual security risks | Lookalike nicknames let one person take more than 4 seats (finding 3); no identity check, so anyone at the device can book under any nickname; in Sheets every editor can change the rules or the counter (7.2) |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

The code-based implementation is ready for a limited demonstration because all eight test cases (T1-T8) pass, and the two selected fixes have been verified. However, it still has some limitations. Finding 3 shows that visually similar nicknames can bypass the duplicate check, while findings 2, 4 and 8 identify remaining validation and code-quality issues. The application also stores bookings only in page memory, so data is lost after reloading. Before using it for a real club event, I would improve nickname validation, fix the remaining code issues and consider adding persistent storage and user identification.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

During this project, I learned that AI coding assistants can speed up implementation, but their output should never be accepted without verification. Claude Code helped me organize the application into separate files, implement the validation rules and create the initial self-check script. It also performed an independent code review and identified several problems that were not covered by my original tests.

Some of its findings were especially useful. For example, it discovered that JavaScript's `value.length` counts UTF-16 code units rather than Unicode characters. I verified this with special Unicode letters and fixed the problem by using `[...value].length`. Another important finding was that the original `selfcheck.js` only printed results without checking whether they were correct. I added assertions so that the script now reports PASS or FAIL and returns a non-zero exit code when a test fails.

I also checked the suggested changes myself using Git diffs, Node.js commands and all eight test cases. The review identified additional issues, including lookalike nicknames and Unicode validation limitations, which I have not fixed yet.

Overall, AI was useful as a coding assistant and reviewer, but testing and making the final engineering decisions remained my responsibility.

**Next improvement:** I would improve Unicode nickname validation, prevent visually similar duplicate nicknames, add persistent storage and expand automated tests.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude Code, VS Code extension, 2026-12-07 (implementation session) |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | Follow `sis-06/README.md`: fill sections 1-2 and the test cases, implement the contract of 2.3 in plain HTML/JS with validation, logic and output separated, and give me Google Sheets formulas for the same rules; stop before every commit so I commit myself |
| Output I used | `code/validate.js`, `logic.js`, `ui.js`, `index.html`, `selfcheck.js`, `code/README.md`; the formulas for C2, D2, E2, I2, K2/L2 in `lowcode/configuration.md`; drafts of the report tables |
| Problems I found in it | The multi-line D2 formula split into 14 cells when pasted; the `;` / `{C\E}` version for my locale was wrong (my sheet uses `,`, the array gave a syntax error); `\p{L}` in `REGEXMATCH` gave #REF! *not a regular expression*; the formulas were not filled down, so row 3 stayed empty in T2; `logic.js:6` used implicit globals (found later by the review, finding 4) |
| Changes I made | Pasted one-line formulas, replaced `\p{L}` with an explicit list of Latin, Cyrillic and Kazakh letters, split the booking list into two `FILTER` formulas, filled C2:E2 down to row 100; recorded every workaround in section 4.3 |
| Verification sources | T1-T8 run by me in Chrome and in Google Sheets (`evidence/*.png`), `node selfcheck.js` output, `git diff` before each commit, the checker `python tests/check_sis.py` |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude Code, VS Code extension, new session in Plan mode, 2026-12-07 (review session) |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | Read-only review of `sis-06/code/` against report 2.3 and 5, in five areas (correctness, security, maintainability, testing, failure handling), with file:line and reproduction steps for each issue; no file changes; run `git status` at the end (full text in 6.1) |
| Output I used | Findings C1, C2, C3, C4, C5, C6, P4, P5 (my findings 1-8 in 6.2); C1 and C6 became fixes 1 and 2; C7 (setup results ignored) was covered by fix 2 |
| Problems I found in it | Its summary calls the "no real test" issue C8, but in the body it is C6; the C6 reproduction says it prints `exit=0` while `echo $?` prints just `0`; C2 and C4 are not contract violations but depend on how 2.3 is read; P4 (`id="module"`) could not be reproduced with the current page |
| Changes I made | None to the review text (pasted unedited, only indented); I re-ran every claimed reproduction myself before labelling it, and wrote my own labels, which differ from its own where I could reproduce a "potential" issue (P5 -> confirmed) |
| Verification sources | `node -e` reproductions of findings 1-8 (outputs quoted in 6.2), `git status` before and after the review (clean), `node selfcheck.js` exit codes before and after fix 2 |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The last run of `python tests/check_sis.py` is 22 PASS, 0 FAIL, 0 ERROR |

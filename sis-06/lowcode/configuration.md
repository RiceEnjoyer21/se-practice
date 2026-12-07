# Low-code version - Google Sheets configuration

Platform: Google Sheets, free Google account. Spreadsheet name: `Club Event Seat Booker`.
Sharing: **Restricted** (only the owner). The interface language is Russian, so the sheet displays the
function names in Russian (ЕСЛИ, СЖПРОБЕЛЫ, ДЛСТР...); the English names below are accepted when pasted.
Argument separator: `,`.

Exports in this folder:

- `seat-booker.xlsx` - File > Download > Microsoft Excel. The simple formulas (C2 `TRIM`, I2 `SUM`)
  are exported as real formulas, but every formula that uses Sheets-only functions (D2 with `LET`,
  E2, K2/L2 with `FILTER`) is exported as `IFERROR(__xludf.DUMMYFUNCTION("..."), <last value>)`:
  Excel keeps the original text but does not recalculate it. The rules are not portable as-is.
- `bookings.csv` - File > Download > CSV of the `Bookings` sheet: values only. It was exported with
  the input rows cleared (a fresh event: headers, Capacity 20, Seats left 20), so it shows the layout,
  not a test run; the test runs are in the `evidence/lowcode-*.png` screenshots.

## Sheet `Bookings`

Each row is one booking request, in the order it was made. The user types only columns A and B.

| Cell | Content | Purpose |
| --- | --- | --- |
| A1 | `Nickname` | input header |
| B1 | `Seats` | input header |
| C1 | `Clean nickname` | |
| D1 | `Result` | the message the user sees |
| E1 | `Booked seats` | seats this row actually took (0 if rejected) |
| H1 / I1 | `Capacity` / `20` | the fixed capacity |
| H2 / I2 | `Seats left` / `=I1-SUM(E2:E)` | the counter |
| K1 / L1 | `Booked nickname` / `Seats` | the booking list |
| K2 | the `FILTER` formula below | spills the accepted nicknames and their seats |

### C2 (filled down to C100)

```text
=IF(A2="", "", TRIM(A2))
```

### D2 (filled down to D100) - rules R1-R4, first failing rule wins

```text
=IF(AND(A2="", B2=""), "",
 LET(nick, TRIM(A2),
     st,   TRIM(TO_TEXT(B2)),
     left, $I$1 - SUM(E$1:E1),
  IF(NOT(AND(LEN(nick) >= 2, LEN(nick) <= 20, REGEXMATCH(nick, "^[A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі0-9]+( [A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі0-9]+)*$"))),
     "Enter a nickname of 2-20 letters or digits.",
  IF(NOT(REGEXMATCH(st, "^[0-9]+$")),
     "Choose 1 to 4 seats.",
  IF(OR(VALUE(st) < 1, VALUE(st) > 4),
     "Choose 1 to 4 seats.",
  IF(COUNTIFS(C$1:C1, nick, E$1:E1, ">0") > 0,
     "This nickname already has a booking.",
  IF(VALUE(st) > left,
     "Not enough seats: only " & left & " left.",
     "Booked " & VALUE(st) & " seat(s) for " & nick & ". Seats left: " & (left - VALUE(st)))))))))
```

The same formula on one line, as it is pasted into D2 (a multi-line paste is split into several cells):

```text
=IF(AND(A2="",B2=""),"",LET(nick,TRIM(A2),st,TRIM(TO_TEXT(B2)),left,$I$1-SUM(E$1:E1),IF(NOT(AND(LEN(nick)>=2,LEN(nick)<=20,REGEXMATCH(nick,"^[A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі0-9]+( [A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі0-9]+)*$"))),"Enter a nickname of 2-20 letters or digits.",IF(NOT(REGEXMATCH(st,"^[0-9]+$")),"Choose 1 to 4 seats.",IF(OR(VALUE(st)<1,VALUE(st)>4),"Choose 1 to 4 seats.",IF(COUNTIFS(C$1:C1,nick,E$1:E1,">0")>0,"This nickname already has a booking.",IF(VALUE(st)>left,"Not enough seats: only "&left&" left.","Booked "&VALUE(st)&" seat(s) for "&nick&". Seats left: "&(left-VALUE(st)))))))))
```

- R1: `LEN` + `REGEXMATCH`. Sheets' regex engine rejected `\p{L}` ("not a regular expression"), so the
  letters are listed explicitly: Latin, Russian Cyrillic (with Ё) and the Kazakh letters, digits 0-9, single spaces.
- R2: `TO_TEXT` turns a typed `2.5` into the text `2.5`, which fails `^[0-9]+$`; empty and `abc` fail too.
- R3: `COUNTIFS` over the rows ABOVE only, counting accepted rows (`E > 0`); `COUNTIFS` ignores letter case.
- R4: seats left before this row = capacity minus all seats booked above.

### E2 (filled down to E100)

```text
=IF(D2 = "", "", IF(LEFT(D2, 6) = "Booked", VALUE(TRIM(TO_TEXT(B2))), 0))
```

### K2 - the booking list

```text
K2: =IFERROR(FILTER(C2:C100, E2:E100>0), "")
L2: =IFERROR(FILTER(E2:E100, E2:E100>0), "")
```

### Formatting

Conditional formatting on D2:D100: text starts with `Booked` -> green fill; is not empty and does
not start with `Booked` -> red fill.

## How a test is run

Every test starts from a fresh event: select A2:B100 and press Delete, so the counter shows 20.
Then type the inputs of the test case row by row and read column D and cell I2.

# Club Event Seat Booker - code-based version

Plain HTML + JavaScript, no framework and no third-party dependencies.

| File | Part |
| --- | --- |
| `validate.js` | input validation (nickname, seats) |
| `logic.js` | core logic: duplicate check, capacity check, new state |
| `ui.js` | user-facing output: message texts and page rendering |
| `index.html` | the page that loads the three scripts |
| `selfcheck.js` | runs the T1-T8 inputs through the logic in Node, compares them with the expected results, prints PASS/FAIL per case and exits with code 1 on any mismatch |

## Build and run

Nothing to build or install. Open the page in a browser, or run the self-check in Node (v18+):

```text
cd sis-06/code
start index.html
node selfcheck.js
```

On macOS use `open index.html`, on Linux `xdg-open index.html`. The bookings live in page memory
only: reloading the page starts a fresh event with 20 seats.

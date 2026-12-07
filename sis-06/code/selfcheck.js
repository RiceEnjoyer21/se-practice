// selfcheck.js - runs the T1-T8 inputs from report.md section 5 through logic + output,
// compares every message and seatsLeft with the expected result, prints PASS/FAIL per case
// and exits with code 1 if any check fails. Run: node selfcheck.js
const { createEvent, book } = require("./logic.js");
const { formatResult } = require("./ui.js");

let failures = 0;
let caseFailed = false;

function check(label, actual, expected) {
  if (actual !== expected) {
    caseFailed = true;
    console.log(`  MISMATCH ${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  }
}

function run(state, nick, seats, expectedMessage, expectedLeft) {
  const r = book(state, nick, seats);
  const message = formatResult(r);
  console.log(`  ${JSON.stringify(nick)}, ${JSON.stringify(seats)} -> ${message} [seatsLeft=${r.state.seatsLeft}]`);
  check(`message for ${JSON.stringify(nick)}`, message, expectedMessage);
  check(`seatsLeft after ${JSON.stringify(nick)}`, r.state.seatsLeft, expectedLeft);
  return r.state;
}

// setup bookings for T7/T8: every one of them must be accepted, or the case starts from a wrong state
function fill(state, list) {
  for (const [n, s] of list) {
    const r = book(state, n, s);
    check(`setup booking ${n}`, r.ok, true);
    state = r.state;
  }
  return state;
}

function testCase(id, body) {
  caseFailed = false;
  console.log(id);
  body();
  console.log(`  => ${caseFailed ? "FAIL" : "PASS"}`);
  if (caseFailed) failures += 1;
}

const SEATS_MSG = "Choose 1 to 4 seats.";
const NICK_MSG = "Enter a nickname of 2-20 letters or digits.";
const DUP_MSG = "This nickname already has a booking.";

testCase("T1 normal", () => {
  run(createEvent(), "Aida", "2", "Booked 2 seat(s) for Aida. Seats left: 18", 18);
});

testCase("T2 boundary", () => {
  const s = run(createEvent(), "Bek", "1", "Booked 1 seat(s) for Bek. Seats left: 19", 19);
  run(s, "Cara", "4", "Booked 4 seat(s) for Cara. Seats left: 15", 15);
});

testCase("T3 boundary", () => {
  const s = run(createEvent(), "Dana", "0", SEATS_MSG, 20);
  run(s, "Dana", "5", SEATS_MSG, 20);
});

testCase("T4 invalid", () => {
  let s = createEvent();
  for (const v of ["2.5", "abc", ""]) s = run(s, "Erik", v, SEATS_MSG, 20);
});

testCase("T5 invalid", () => {
  let s = createEvent();
  for (const v of ["", "A", "<b>x</b>", "ABCDEFGHIJKLMNOPQRSTU"]) s = run(s, v, "1", NICK_MSG, 20);
});

testCase("T6 repeated", () => {
  let s = run(createEvent(), "Aida", "2", "Booked 2 seat(s) for Aida. Seats left: 18", 18);
  s = run(s, "aida", "1", DUP_MSG, 18);
  s = run(s, "Aida", "2", DUP_MSG, 18);
  check("number of bookings", s.bookings.length, 1);
});

testCase("T7 error", () => {
  let s = fill(createEvent(), [["U1", "4"], ["U2", "4"], ["U3", "4"], ["U4", "4"], ["U5", "1"]]);
  s = run(s, "Zed", "4", "Not enough seats: only 3 left.", 3);
  check("Zed in list", s.bookings.some((b) => b.nickname === "Zed"), false);
});

testCase("T8 error", () => {
  const s = fill(createEvent(), [["U1", "4"], ["U2", "4"], ["U3", "4"], ["U4", "4"], ["U5", "4"]]);
  run(s, "Late", "1", "Not enough seats: only 0 left.", 0);
});

console.log(`\n${8 - failures}/8 cases PASS`);
process.exitCode = failures === 0 ? 0 : 1;

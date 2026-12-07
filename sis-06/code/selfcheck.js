// selfcheck.js - runs the T1-T8 inputs from report.md section 5 through logic + output
// and prints what the implementation actually returns. Run: node selfcheck.js
const { createEvent, book } = require("./logic.js");
const { formatResult } = require("./ui.js");

function run(state, nick, seats) {
  const r = book(state, nick, seats);
  console.log(`  ${JSON.stringify(nick)}, ${JSON.stringify(seats)} -> ${formatResult(r)} [seatsLeft=${r.state.seatsLeft}]`);
  return r.state;
}

function fill(state, list) {
  for (const [n, s] of list) state = book(state, n, s).state;
  return state;
}

let s;
console.log("T1 normal");
run(createEvent(), "Aida", "2");

console.log("T2 boundary");
s = run(createEvent(), "Bek", "1");
run(s, "Cara", "4");

console.log("T3 boundary");
s = run(createEvent(), "Dana", "0");
run(s, "Dana", "5");

console.log("T4 invalid");
s = createEvent();
for (const v of ["2.5", "abc", ""]) s = run(s, "Erik", v);

console.log("T5 invalid");
s = createEvent();
for (const v of ["", "A", "<b>x</b>", "ABCDEFGHIJKLMNOPQRSTU"]) s = run(s, v, "1");

console.log("T6 repeated");
s = run(createEvent(), "Aida", "2");
s = run(s, "aida", "1");
s = run(s, "Aida", "2");
console.log(`  bookings: ${JSON.stringify(s.bookings)}`);

console.log("T7 error");
s = fill(createEvent(), [["U1", "4"], ["U2", "4"], ["U3", "4"], ["U4", "4"], ["U5", "1"]]);
s = run(s, "Zed", "4");
console.log(`  Zed in list: ${s.bookings.some((b) => b.nickname === "Zed")}`);

console.log("T8 error");
s = fill(createEvent(), [["U1", "4"], ["U2", "4"], ["U3", "4"], ["U4", "4"], ["U5", "4"]]);
run(s, "Late", "1");

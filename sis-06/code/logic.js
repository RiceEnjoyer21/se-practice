// logic.js - core booking logic (rules R3 and R4, and the state change).
// Pure functions: book() returns a NEW state and never mutates the one it receives.

if (typeof module !== "undefined") {
  // in Node the validators come from validate.js; in the browser they are globals
  ({ validateNickname, validateSeats } = require("./validate.js"));
}

const CAPACITY = 20;

function createEvent(capacity = CAPACITY) {
  return { capacity, seatsLeft: capacity, bookings: [] };
}

function book(state, rawNickname, rawSeats) {
  const nick = validateNickname(rawNickname);
  if (!nick.ok) return { ok: false, error: nick.error, state };

  const seats = validateSeats(rawSeats);
  if (!seats.ok) return { ok: false, error: seats.error, state };

  const key = nick.value.toLowerCase();
  if (state.bookings.some((b) => b.nickname.toLowerCase() === key)) {
    return { ok: false, error: "DUPLICATE", state };
  }

  if (seats.value > state.seatsLeft) {
    return { ok: false, error: "NOT_ENOUGH", seatsLeft: state.seatsLeft, state };
  }

  const booking = { nickname: nick.value, seats: seats.value };
  const next = {
    capacity: state.capacity,
    seatsLeft: state.seatsLeft - seats.value,
    bookings: [...state.bookings, booking],
  };
  return { ok: true, booking, seatsLeft: next.seatsLeft, state: next };
}

if (typeof module !== "undefined") {
  module.exports = { CAPACITY, createEvent, book };
}

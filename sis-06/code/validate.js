// validate.js - input validation only (rules R1 and R2 of the contract).
// Returns { ok: true, value } or { ok: false, error: <code> }. Never touches the DOM or the state.

const NICK_MIN = 2;
const NICK_MAX = 20;
const SEATS_MIN = 1;
const SEATS_MAX = 4;
// letters and digits of any alphabet, words separated by single spaces
const NICK_PATTERN = /^[\p{L}\p{N}]+(?: [\p{L}\p{N}]+)*$/u;

function validateNickname(raw) {
  const value = String(raw ?? "").trim();
  // count characters (code points), not UTF-16 units: "𝐀" is one character, not two
  const length = [...value].length;
  if (length < NICK_MIN || length > NICK_MAX || !NICK_PATTERN.test(value)) {
    return { ok: false, error: "BAD_NICKNAME" };
  }
  return { ok: true, value };
}

function validateSeats(raw) {
  const text = String(raw ?? "").trim();
  if (!/^\d+$/.test(text)) {
    return { ok: false, error: "BAD_SEATS" };
  }
  const value = Number(text);
  if (value < SEATS_MIN || value > SEATS_MAX) {
    return { ok: false, error: "BAD_SEATS" };
  }
  return { ok: true, value };
}

if (typeof module !== "undefined") {
  module.exports = { validateNickname, validateSeats, NICK_MIN, NICK_MAX, SEATS_MIN, SEATS_MAX };
}

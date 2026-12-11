// Validation: README §3.3 rules 1-3 (invalid_time, past_time, too_long), in that order.
// Turns the raw field values into numbers, or returns the first broken rule. Pure: no React, no I/O.

import {
  MAX_DURATION_MINUTES,
  MINUTES_IN_DAY,
  toMinutes,
  type CheckInput,
  type CheckResult,
} from './contract';

export type ValidRequest = {
  startMin: number;
  endMin: number;
  nowMin: number;
  durationMinutes: number;
};

export type ValidationOutcome =
  | { ok: true; request: ValidRequest }
  | { ok: false; result: CheckResult };

function reject(reasonCode: CheckResult['reasonCode'], message: string): ValidationOutcome {
  return { ok: false, result: { isAvailable: false, reasonCode, message } };
}

// A whole number written with digits only, an optional minus sign and spaces around it.
// "abc", "1.5", "1e2", "" and "<img ...>" are not whole numbers.
function parseWholeNumber(raw: string): number | null {
  const text = raw.trim();
  if (!/^-?\d+$/.test(text)) return null;
  const n = Number(text);
  return Number.isSafeInteger(n) ? n : null;
}

export function validateRequest(input: Pick<CheckInput, 'start' | 'durationMinutes' | 'now'>): ValidationOutcome {
  const startMin = toMinutes(input.start);
  const nowMin = toMinutes(input.now);
  const durationMinutes = parseWholeNumber(input.durationMinutes);

  // Rule 1: invalid_time - the start or now is not a time, the duration is not a whole number,
  // is 0 or less, or the end is after 24:00.
  if (startMin === null) return reject('invalid_time', 'Enter a start time as HH:MM.');
  if (nowMin === null) return reject('invalid_time', 'Enter the current time as HH:MM.');
  if (durationMinutes === null || durationMinutes <= 0) {
    return reject('invalid_time', 'Enter a duration from 1 to 120 minutes.');
  }
  const endMin = startMin + durationMinutes;
  if (endMin > MINUTES_IN_DAY) return reject('invalid_time', 'The booking must end by 24:00.');

  // Rule 2: past_time - the start is not after the current time.
  if (startMin <= nowMin) return reject('past_time', 'Choose a start time later than now.');

  // Rule 3: too_long - more than 120 minutes.
  if (durationMinutes > MAX_DURATION_MINUTES) {
    return reject(
      'too_long',
      `${durationMinutes} minutes is too long: a booking can last at most ${MAX_DURATION_MINUTES} minutes. ` +
        `Choose ${MAX_DURATION_MINUTES} minutes or less, or split the booking.`,
    );
  }

  return { ok: true, request: { startMin, endMin, nowMin, durationMinutes } };
}

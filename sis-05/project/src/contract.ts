// The Week 12 common contract (README §3): the fixed data, the field types and the six reason codes.
// No React and no I/O here. Everything is fictional.

export const ROOM_LABEL = 'Room A-101';

export type Booking = { readonly id: string; readonly start: number; readonly end: number }; // minutes after 00:00

// README §3.1: B1 10:00-11:00 and B2 14:00-15:00, the same day as the request. Frozen: a check only reads it.
export const BOOKINGS: readonly Booking[] = Object.freeze([
  Object.freeze({ id: 'B1', start: 600, end: 660 }),
  Object.freeze({ id: 'B2', start: 840, end: 900 }),
]);

export const DEFAULT_NOW = '09:00';
export const MINUTES_IN_DAY = 1440;
export const MAX_DURATION_MINUTES = 120;

// README §3.3, in rule order. Spelled exactly as in the contract.
export const REASON_CODES = [
  'invalid_time',
  'past_time',
  'too_long',
  'room_blocked',
  'overlap',
  'available',
] as const;
export type ReasonCode = (typeof REASON_CODES)[number];

// README §3.2: the inputs as the page receives them (raw text from the fields) and the three outputs.
export type CheckInput = {
  start: string; // "HH:MM"
  durationMinutes: string; // raw text from the field: validated, never trusted
  roomBlocked: boolean;
  now: string; // "HH:MM"
  bookings: readonly Booking[];
};

export type CheckResult = {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
};

// "HH:MM" (00:00-23:59) to minutes after midnight, or null for anything else.
export function toMinutes(time: string): number | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(time.trim());
  if (!m) return null;
  const h = Number(m[1]);
  const mm = Number(m[2]);
  if (h > 23 || mm > 59) return null;
  return h * 60 + mm;
}

// Minutes after midnight to "HH:MM" (1440 is shown as "24:00").
export function formatMinutes(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

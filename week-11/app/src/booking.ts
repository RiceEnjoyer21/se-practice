// Pure booking rules for one room. No React, no I/O, and inputs are never mutated (AC5).

export type ExistingBooking = { start: number; end: number };

export type BookingRequest = {
  start: number; // minutes after midnight
  end: number;
  now: number;
  blocked: boolean;
  bookings: ExistingBooking[];
};

export type Verdict =
  | { kind: 'available' }
  | { kind: 'unavailable'; reasons: string[] };

// Why a request is (un)available. The deterministic code decides it, never a model.
export const REASON_CODES = [
  'invalid_time',
  'past_time',
  'too_long',
  'room_blocked',
  'overlap',
  'available',
] as const;
export type ReasonCode = (typeof REASON_CODES)[number];

export const MINUTES_IN_DAY = 1440;
export const MAX_BOOKING_MINUTES = 120;

type Violation = { code: Exclude<ReasonCode, 'available'>; message: string };

// The single copy of the rules. Returns one violation per broken rule, in rule order;
// empty means Available. An invalid interval stops the checks, because the other rules
// assume a valid interval.
function findViolations({ start, end, now, blocked, bookings }: BookingRequest): Violation[] {
  // AC1: valid interval within the day
  if (!(0 <= start && start < end && end <= MINUTES_IN_DAY)) {
    return [
      {
        code: 'invalid_time',
        message: 'Enter a valid time interval (start before end, within 00:00–24:00).',
      },
    ];
  }

  const violations: Violation[] = [];
  // AC1: start after the current time
  if (!(start > now)) {
    violations.push({ code: 'past_time', message: 'Start time must be after the current time.' });
  }
  // AC2: maximum duration
  if (end - start > MAX_BOOKING_MINUTES) {
    violations.push({ code: 'too_long', message: 'Booking length cannot exceed 120 minutes.' });
  }
  // AC3: blocked room
  if (blocked) {
    violations.push({
      code: 'room_blocked',
      message: 'This room is currently blocked and cannot be booked.',
    });
  }
  // AC4: overlap; bookings that only touch at an endpoint are allowed
  if (bookings.some((b) => start < b.end && end > b.start)) {
    violations.push({ code: 'overlap', message: 'The interval overlaps an existing booking.' });
  }
  return violations;
}

// The reason code of the first broken rule, in the order of README §3.1, or 'available'.
export function availabilityReason(request: BookingRequest): ReasonCode {
  const violations = findViolations(request);
  return violations.length === 0 ? 'available' : violations[0].code;
}

// Returns true (Available) or false (Unavailable).
export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}

// Page-facing verdict: same decision as canBook, plus the reasons to show the student (AC6).
export function evaluateAvailability(
  room: { blocked: boolean; bookings: ExistingBooking[] } | null,
  startMin: number | null,
  endMin: number | null,
  currentMin: number
): Verdict {
  if (!room) return { kind: 'unavailable', reasons: ['Select a room.'] };
  if (startMin === null || endMin === null) {
    return {
      kind: 'unavailable',
      reasons: ['Enter a valid time interval (start before end, within 00:00–24:00).'],
    };
  }

  const violations = findViolations({
    start: startMin,
    end: endMin,
    now: currentMin,
    blocked: room.blocked,
    bookings: room.bookings,
  });
  return violations.length === 0
    ? { kind: 'available' }
    : { kind: 'unavailable', reasons: violations.map((v) => v.message) };
}

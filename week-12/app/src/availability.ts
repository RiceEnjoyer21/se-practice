// Availability calculation: README §3.3 rules 4-6 (room_blocked, overlap, available), after validation.
// Deterministic and pure: it reads the bookings and never changes them (SC5, T8).

import { formatMinutes, ROOM_LABEL, type CheckInput, type CheckResult } from './contract';
import { validateRequest } from './validation';

export function checkAvailability(input: CheckInput): CheckResult {
  const validation = validateRequest(input);
  if (!validation.ok) return validation.result;
  const { startMin, endMin } = validation.request;

  // Rule 4: room_blocked.
  if (input.roomBlocked) {
    return { isAvailable: false, reasonCode: 'room_blocked', message: `${ROOM_LABEL} is blocked.` };
  }

  // Rule 5: overlap - start < booking.end and end > booking.start. Touching (end == start) is not an overlap.
  const hit = input.bookings.find((b) => startMin < b.end && endMin > b.start);
  if (hit) {
    return {
      isAvailable: false,
      reasonCode: 'overlap',
      message: `Overlaps the booking ${formatMinutes(hit.start)}-${formatMinutes(hit.end)}.`,
    };
  }

  // Rule 6: available.
  return {
    isAvailable: true,
    reasonCode: 'available',
    message: `${ROOM_LABEL} is available ${formatMinutes(startMin)}-${formatMinutes(endMin)}.`,
  };
}

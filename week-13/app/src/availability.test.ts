// Week 12 contract (README §3): T1-T8 and the edges around them.
import { describe, expect, it } from 'vitest';
import { checkAvailability } from './availability';
import { validateRequest } from './validation';
import { BOOKINGS, REASON_CODES, type CheckInput } from './contract';

// README §3.1: now 09:00, B1 and B2, not blocked unless the case says so.
function check(start: string, durationMinutes: string, roomBlocked = false, now = '09:00') {
  const input: CheckInput = { start, durationMinutes, roomBlocked, now, bookings: BOOKINGS };
  return checkAvailability(input);
}

describe('README §3.5 cases T1-T8', () => {
  it('T1 valid free interval: 11:30, 60 min -> available', () => {
    expect(check('11:30', '60')).toEqual({
      isAvailable: true,
      reasonCode: 'available',
      message: 'Room A-101 is available 11:30-12:30.',
    });
  });

  it('T2 overlap: 10:30, 60 min -> overlap with B1', () => {
    expect(check('10:30', '60')).toEqual({
      isAvailable: false,
      reasonCode: 'overlap',
      message: 'Overlaps the booking 10:00-11:00.',
    });
  });

  it('T3 blocked room: 11:30, 60 min, blocked -> room_blocked', () => {
    expect(check('11:30', '60', true)).toMatchObject({ isAvailable: false, reasonCode: 'room_blocked' });
  });

  it('T4 duration 0: 11:30, 0 min -> invalid_time', () => {
    expect(check('11:30', '0')).toMatchObject({ isAvailable: false, reasonCode: 'invalid_time' });
  });

  it('T5 duration 121: 11:30, 121 min -> too_long', () => {
    expect(check('11:30', '121')).toMatchObject({ isAvailable: false, reasonCode: 'too_long' });
  });

  it('T6 past start: 08:00, 30 min -> past_time', () => {
    expect(check('08:00', '30')).toMatchObject({ isAvailable: false, reasonCode: 'past_time' });
  });

  it('T7 adjacent: 13:00, 60 min ends when B2 starts -> available', () => {
    expect(check('13:00', '60')).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });

  it('T8 bookings unchanged after T1-T7', () => {
    const before = JSON.stringify(BOOKINGS);
    check('11:30', '60');
    check('10:30', '60');
    check('11:30', '60', true);
    check('11:30', '0');
    check('11:30', '121');
    check('08:00', '30');
    check('13:00', '60');
    expect(JSON.stringify(BOOKINGS)).toBe(before);
    expect(BOOKINGS.map((b) => b.id)).toEqual(['B1', 'B2']);
    expect(Object.isFrozen(BOOKINGS)).toBe(true);
    expect(BOOKINGS.every((b) => Object.isFrozen(b))).toBe(true);
  });
});

describe('rule order (README §3.3)', () => {
  it('invalid_time wins over past_time (08:00, 0 min)', () => {
    expect(check('08:00', '0').reasonCode).toBe('invalid_time');
  });
  it('past_time wins over too_long (08:00, 121 min)', () => {
    expect(check('08:00', '121').reasonCode).toBe('past_time');
  });
  it('too_long wins over room_blocked (11:30, 121 min, blocked)', () => {
    expect(check('11:30', '121', true).reasonCode).toBe('too_long');
  });
  it('room_blocked wins over overlap (10:30, 60 min, blocked)', () => {
    expect(check('10:30', '60', true).reasonCode).toBe('room_blocked');
  });
});

describe('edges', () => {
  it('a start equal to now is past_time (09:00 at now 09:00)', () => {
    expect(check('09:00', '30').reasonCode).toBe('past_time');
  });
  it('120 minutes is allowed, 121 is not', () => {
    expect(check('15:00', '120').reasonCode).toBe('available');
    expect(check('15:00', '121').reasonCode).toBe('too_long');
  });
  it('touching B1 at its end is available (11:00, 60 min)', () => {
    expect(check('11:00', '60').reasonCode).toBe('available');
  });
  it('one minute into B2 is an overlap (13:01, 60 min)', () => {
    expect(check('13:01', '60')).toMatchObject({ reasonCode: 'overlap', message: 'Overlaps the booking 14:00-15:00.' });
  });
  it('an end exactly at 24:00 is allowed, after it is invalid_time', () => {
    expect(check('23:00', '60').reasonCode).toBe('available');
    expect(check('23:30', '60').reasonCode).toBe('invalid_time');
  });
  it('a missing or malformed start or now is invalid_time', () => {
    expect(check('', '60').reasonCode).toBe('invalid_time');
    expect(check('25:00', '60').reasonCode).toBe('invalid_time');
    expect(check('11:30', '60', false, '').reasonCode).toBe('invalid_time');
  });
});

describe('hostile and malformed durations (SC6, security review)', () => {
  for (const raw of ['abc', '-5', '', '  ', '1.5', '1e2', '<img src=x onerror=alert(1)>', '60abc']) {
    it(`"${raw}" -> invalid_time with a plain message`, () => {
      const result = check('11:30', raw);
      expect(result.reasonCode).toBe('invalid_time');
      expect(result.isAvailable).toBe(false);
      expect(result.message).not.toContain('<');
    });
  }
  it('spaces around a whole number are accepted (" 60 ")', () => {
    expect(check('11:30', ' 60 ').reasonCode).toBe('available');
  });
});

describe('the three parts', () => {
  it('validation alone stops at rules 1-3 and passes a valid request on', () => {
    expect(validateRequest({ start: '11:30', durationMinutes: '60', now: '09:00' })).toEqual({
      ok: true,
      request: { startMin: 690, endMin: 750, nowMin: 540, durationMinutes: 60 },
    });
  });
  it('every result uses one of the six codes', () => {
    const codes = [check('11:30', '60'), check('10:30', '60'), check('11:30', '60', true), check('11:30', '0'),
      check('11:30', '121'), check('08:00', '30')].map((r) => r.reasonCode);
    for (const code of codes) expect(REASON_CODES).toContain(code);
    expect(new Set(codes).size).toBe(6);
  });
});

// Week 13, issue #21: pin the 121-minute message from issue #20 (README §3.3 of Week 13).
describe('Week 13 regression: the 121-minute message', () => {
  it('C3: 121 minutes is too_long and says the limit', () => {
    const result = check('11:30', '121');
    expect(result.isAvailable).toBe(false);
    expect(result.reasonCode).toBe('too_long');
    expect(result.message).toContain('120 minutes'); // the limit
    expect(result.message).toContain('121'); // what the student entered
    expect(result.message).toMatch(/choose 120 minutes or less|split the booking/i); // what to do
    expect(result.message).toBe(
      '121 minutes is too long: a booking can last at most 120 minutes. ' +
        'Choose 120 minutes or less, or split the booking.',
    );
  });

  it('150 minutes is too_long and the message shows the duration entered', () => {
    const result = check('11:30', '150');
    expect(result.reasonCode).toBe('too_long');
    expect(result.message).toBe(
      '150 minutes is too long: a booking can last at most 120 minutes. ' +
        'Choose 120 minutes or less, or split the booking.',
    );
  });

  it('C2: 120 minutes, the limit, is still available', () => {
    expect(check('11:30', '120')).toEqual({
      isAvailable: true,
      reasonCode: 'available',
      message: 'Room A-101 is available 11:30-13:30.',
    });
  });
});

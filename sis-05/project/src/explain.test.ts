import { describe, expect, test, vi } from 'vitest';
import { availabilityReason, canBook, type BookingRequest } from './booking';
import {
  explainAvailability,
  failingAdapter,
  mockAdapter,
  type ExplainInput,
  type ExplanationAdapter,
} from './explain';

// The deck's fixture (slide 27): now = 09:00, one booking 10:00-11:00, room open.
const NOW = 9 * 60;
const BOOKINGS = [{ start: 10 * 60, end: 11 * 60 }];

function minutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

// The deterministic decision, exactly as the page builds it: canBook + availabilityReason.
function decide(start: string, end: string, changes: Partial<BookingRequest> = {}): ExplainInput {
  const request: BookingRequest = {
    start: minutes(start),
    end: minutes(end),
    now: NOW,
    blocked: false,
    bookings: BOOKINGS.map((b) => ({ ...b })),
    ...changes,
  };
  return {
    roomLabel: 'Engineering 101',
    start,
    end,
    isAvailable: canBook(request),
    reasonCode: availabilityReason(request),
  };
}

// Fake adapters for the failure cases (README Part 5).
const neverAnswers: ExplanationAdapter = () => new Promise(() => {});
const throws: ExplanationAdapter = async () => {
  throw new Error('503 Service Unavailable');
};

describe('explainAvailability: the deck cases E1-E9', () => {
  test('E1 F2: 11:00-12:00 at 09:00 next to 10:00-11:00 is available and the explanation says so', async () => {
    const input = decide('11:00', '12:00');
    expect(input.reasonCode).toBe('available');
    expect(input.isAvailable).toBe(true);

    const result = await explainAvailability(input, mockAdapter, 1000);
    expect(result.status).toBe('explained');
    if (result.status !== 'explained') return;
    expect(result.source).toBe('model');
    expect(result.isAvailable).toBe(true);
    expect(result.explanation).toMatch(/\bavailable\b/i);
    expect(result.explanation).not.toMatch(/unavailable|not available/i);
  });

  test('E2 F2: 10:30-11:30 overlaps 10:00-11:00, is unavailable and the explanation mentions the overlap', async () => {
    const input = decide('10:30', '11:30');
    expect(input.reasonCode).toBe('overlap');
    expect(input.isAvailable).toBe(false);

    const result = await explainAvailability(input, mockAdapter, 1000);
    expect(result.status).toBe('explained');
    if (result.status !== 'explained') return;
    expect(result.source).toBe('model');
    expect(result.isAvailable).toBe(false);
    expect(result.explanation).toMatch(/unavailable/i);
    expect(result.explanation).toMatch(/overlap/i);
  });

  test('E3 F2: a blocked room gives room_blocked and an unavailable explanation', async () => {
    const input = decide('11:00', '12:00', { blocked: true });
    expect(input.reasonCode).toBe('room_blocked');

    const result = await explainAvailability(input, mockAdapter, 1000);
    expect(result.status === 'explained' && result.isAvailable).toBe(false);
    expect(result.status === 'explained' && result.explanation).toMatch(/unavailable.*blocked/i);
  });

  test('E4 F2: 12:30-12:00 is reversed and gives invalid_time', async () => {
    const input = decide('12:30', '12:00');
    expect(input.reasonCode).toBe('invalid_time');
    expect(input.isAvailable).toBe(false);

    const result = await explainAvailability(input, mockAdapter, 1000);
    expect(result.status === 'explained' && result.explanation).toMatch(/unavailable/i);
  });

  test('E5 F2: 08:00-08:30 at 09:00 is in the past and gives past_time', async () => {
    const input = decide('08:00', '08:30');
    expect(input.reasonCode).toBe('past_time');
    expect(input.isAvailable).toBe(false);

    const result = await explainAvailability(input, mockAdapter, 1000);
    expect(result.status === 'explained' && result.explanation).toMatch(/unavailable/i);
  });

  test('E6 F3: a blank room label is rejected before the adapter is called', async () => {
    const adapter = vi.fn(mockAdapter);
    const result = await explainAvailability({ ...decide('11:00', '12:00'), roomLabel: '   ' }, adapter, 1000);
    expect(result.status).toBe('rejected');
    expect(adapter).not.toHaveBeenCalled();
  });

  test('E7 F3: a 500-character room label is rejected before the adapter is called', async () => {
    const adapter = vi.fn(mockAdapter);
    const result = await explainAvailability({ ...decide('11:00', '12:00'), roomLabel: 'x'.repeat(500) }, adapter, 1000);
    expect(result.status).toBe('rejected');
    expect(adapter).not.toHaveBeenCalled();
  });

  test('E8 F4: an adapter that never answers times out into the fallback', async () => {
    const input = decide('10:30', '11:30');
    const began = Date.now();
    const result = await explainAvailability(input, neverAnswers, 100);
    const took = Date.now() - began;

    expect(took).toBeLessThan(1000);
    expect(result.status).toBe('explained');
    if (result.status !== 'explained') return;
    expect(result.source).toBe('fallback');
    expect(result.fallbackReason).toBe('timeout');
    expect(result.isAvailable).toBe(false);
    expect(result.explanation).toMatch(/unavailable.*overlap/i);
  });

  test('E9 F4: an adapter that throws gives the fallback, and so does the page failingAdapter', async () => {
    const input = decide('11:00', '12:00');
    for (const adapter of [throws, failingAdapter]) {
      const result = await explainAvailability(input, adapter, 1000);
      expect(result.status).toBe('explained');
      if (result.status !== 'explained') return;
      expect(result.source).toBe('fallback');
      expect(result.fallbackReason).toBe('error');
      expect(result.isAvailable).toBe(true);
      expect(result.explanation).toMatch(/available/i);
    }
  });
});

describe('explainAvailability: the output is checked before it is shown (F2)', () => {
  test('F2: an answer that contradicts the decision is replaced by the fallback', async () => {
    const input = decide('10:30', '11:30'); // overlap: unavailable
    const liar: ExplanationAdapter = async () => ({ explanation: 'Good news: Engineering 101 is free, go ahead.' });
    const result = await explainAvailability(input, liar, 1000);
    expect(result.status === 'explained' && result.source).toBe('fallback');
    expect(result.status === 'explained' && result.fallbackReason).toBe('invalid_output');
    expect(result.status === 'explained' && result.isAvailable).toBe(false);
  });

  test('F2: an answer that names a time the request does not contain is replaced by the fallback', async () => {
    const input = decide('11:00', '12:00');
    const inventor: ExplanationAdapter = async () => ({
      explanation: 'Engineering 101 is available from 11:00 to 12:00, right after the 10:15 seminar.',
    });
    const result = await explainAvailability(input, inventor, 1000);
    expect(result.status === 'explained' && result.source).toBe('fallback');
  });

  test('V2 F2: a double negative or a positive status never passes for an unavailable decision', async () => {
    const input = decide('10:30', '11:30'); // overlap: unavailable
    const answers = [
      'Engineering 101 is not unavailable; go ahead and book it.', // the reviewer's case
      "Engineering 101 isn't unavailable for 10:30–11:30.",
      'Engineering 101 is available for 10:30–11:30, nothing cannot stop you.',
    ];
    for (const text of answers) {
      const result = await explainAvailability(input, async () => ({ explanation: text }), 1000);
      expect(result.status === 'explained' && result.source, text).toBe('fallback');
      expect(result.status === 'explained' && result.isAvailable).toBe(false);
    }
    // The honest answers still pass, for both decisions.
    const ok = await explainAvailability(input, mockAdapter, 1000);
    expect(ok.status === 'explained' && ok.source).toBe('model');
    const okAvailable = await explainAvailability(decide('11:00', '12:00'), mockAdapter, 1000);
    expect(okAvailable.status === 'explained' && okAvailable.source).toBe('model');
  });

  test('F2: an answer longer than 280 characters or with three sentences is replaced by the fallback', async () => {
    const input = decide('11:00', '12:00');
    const long: ExplanationAdapter = async () => ({ explanation: 'Available. '.repeat(30) });
    const three: ExplanationAdapter = async () => ({ explanation: 'It is available. It is free. Go.' });
    for (const adapter of [long, three]) {
      const result = await explainAvailability(input, adapter, 1000);
      expect(result.status === 'explained' && result.source).toBe('fallback');
    }
  });
});

// R2 (sis-05 risk register): the engine allows a booking that ends exactly at 24:00 (availability.test.ts
// "an end exactly at 24:00 is allowed"), so the explanation must accept that end time too.
describe('R2 an end time of 24:00', () => {
  test('R2 23:00-24:00, available, is explained, not rejected', async () => {
    const input = decide('23:00', '24:00');
    expect(input).toMatchObject({ isAvailable: true, reasonCode: 'available' });
    const result = await explainAvailability(input, mockAdapter);
    expect(result).toMatchObject({ status: 'explained', source: 'model', isAvailable: true });
  });

  test('R2 24:00 is still rejected as a start time', async () => {
    const result = await explainAvailability({ ...decide('23:00', '24:00'), start: '24:00' }, mockAdapter);
    expect(result).toEqual({ status: 'rejected', error: 'The start time must be HH:MM.' });
  });

  test('R2 an end after 24:00 is still rejected', async () => {
    const result = await explainAvailability({ ...decide('23:00', '24:00'), end: '24:30' }, mockAdapter);
    expect(result).toEqual({ status: 'rejected', error: 'The end time must be HH:MM.' });
  });
});

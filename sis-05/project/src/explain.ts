// Explain availability: turns the deterministic decision into a short sentence for a student.
//
// The rule engine (booking.ts: availabilityReason / canBook) DECIDES. This module only EXPLAINS.
// It never changes isAvailable, and when the adapter is slow, fails or answers something that
// does not agree with the decision, it shows a deterministic fallback built from the reason code.
// No network, no key: the adapter used by the page and the tests is a mock.

import { REASON_CODES, type ReasonCode } from './booking';

// ---------------------------------------------------------------- the contract (README §3.2)

export type ExplainInput = {
  roomLabel: string; // 1-60 characters after trimming
  start: string; // "HH:MM"
  end: string; // "HH:MM"
  isAvailable: boolean; // from canBook
  reasonCode: ReasonCode; // from availabilityReason
};

export type ExplainOutput = { explanation: string };

// What a model would implement: structured input in, { explanation } out.
// The signal is aborted when explainAvailability gives up waiting.
export type ExplanationAdapter = (input: ExplainInput, signal: AbortSignal) => Promise<ExplainOutput>;

export type FallbackReason = 'timeout' | 'error' | 'invalid_output';

export type ExplainResult =
  | { status: 'rejected'; error: string }
  | {
      status: 'explained';
      source: 'model' | 'fallback';
      explanation: string;
      isAvailable: boolean; // always the input's value, copied, never derived from text
      fallbackReason?: FallbackReason;
    };

export const DEFAULT_TIMEOUT_MS = 2000;
export const MAX_ROOM_LABEL_LENGTH = 60;
export const MAX_EXPLANATION_LENGTH = 280;
export const MAX_SENTENCES = 2;

// The instruction a real (server-side) adapter would send with the JSON input: prompt C of
// lab-report.md §5, chosen in §5.4. The mock does not read it; the output check below applies
// to any adapter's answer regardless of this text.
export const SYSTEM_INSTRUCTION = `Explain a campus room booking decision to a student in one or two short sentences, using only the facts in the JSON. The status in isAvailable is final and must not be changed, and you must not mention any time, booking or person that is not in the input.

Example input:
{"roomLabel": "Science Lab A", "start": "14:00", "end": "17:00", "isAvailable": false, "reasonCode": "too_long"}
Example answer:
{"explanation": "Science Lab A is unavailable for 14:00–17:00 because a booking can last at most 120 minutes."}

Answer every input in the same JSON form.`;

const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;
// R2: an end may also be exactly 24:00, because the engine allows a booking to end at midnight
// (formatMinutes(1440) === "24:00"). A start of 24:00 stays invalid.
const END_HHMM = /^(([01]\d|2[0-3]):[0-5]\d|24:00)$/;

// ---------------------------------------------------------------- input validation (F3)

export type InputCheck = { ok: true; input: ExplainInput } | { ok: false; error: string };

export function validateInput(raw: unknown): InputCheck {
  if (typeof raw !== 'object' || raw === null) return { ok: false, error: 'The request is missing.' };
  const r = raw as Record<string, unknown>;

  if (typeof r.roomLabel !== 'string') return { ok: false, error: 'The room label must be text.' };
  const roomLabel = r.roomLabel.trim();
  if (roomLabel.length === 0) return { ok: false, error: 'The room label is empty.' };
  if (roomLabel.length > MAX_ROOM_LABEL_LENGTH) {
    return { ok: false, error: `The room label is longer than ${MAX_ROOM_LABEL_LENGTH} characters.` };
  }

  if (typeof r.start !== 'string' || !HHMM.test(r.start)) {
    return { ok: false, error: 'The start time must be HH:MM.' };
  }
  if (typeof r.end !== 'string' || !END_HHMM.test(r.end)) {
    return { ok: false, error: 'The end time must be HH:MM.' };
  }

  if (typeof r.isAvailable !== 'boolean') {
    return { ok: false, error: 'The availability status must be true or false.' };
  }
  if (typeof r.reasonCode !== 'string' || !(REASON_CODES as readonly string[]).includes(r.reasonCode)) {
    return { ok: false, error: 'The reason code is not one of the six known codes.' };
  }
  const reasonCode = r.reasonCode as ReasonCode;
  if (r.isAvailable !== (reasonCode === 'available')) {
    return { ok: false, error: 'The status and the reason code disagree.' };
  }

  return { ok: true, input: { roomLabel, start: r.start, end: r.end, isAvailable: r.isAvailable, reasonCode } };
}

// ---------------------------------------------------------------- output validation (F2)

const NEGATIVE = /\b(unavailable|not available|cannot|can't|isn't available)\b/i;
// V2: the status must be stated, not just mentioned. "is not unavailable" contains "unavailable",
// so a word search alone let a contradiction through.
const SAYS_AVAILABLE = /\b(is|are)\s+available\b/i;
const SAYS_UNAVAILABLE = /\b(is|are)\s+(unavailable|not available)\b/i;
const DOUBLE_NEGATIVE = /(\bnot|n't|\bnever)\s+unavailable\b/i;
const ANY_TIME = /\b(\d{1,2}):(\d{2})\b/g;

function countSentences(text: string): number {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0).length;
}

// Returns null when the output may be shown, or why it may not.
export function validateOutput(output: unknown, input: ExplainInput): string | null {
  if (typeof output !== 'object' || output === null) return 'no output object';
  const explanation = (output as Record<string, unknown>).explanation;
  if (typeof explanation !== 'string') return 'explanation is not a string';
  const text = explanation.trim();
  if (text.length === 0) return 'explanation is empty';
  if (text.length > MAX_EXPLANATION_LENGTH) return `explanation is longer than ${MAX_EXPLANATION_LENGTH} characters`;
  if (countSentences(text) > MAX_SENTENCES) return `explanation has more than ${MAX_SENTENCES} sentences`;

  if (DOUBLE_NEGATIVE.test(text)) return 'explanation uses a double negative about the status';
  const saysNegative = NEGATIVE.test(text);
  if (input.isAvailable && (saysNegative || !SAYS_AVAILABLE.test(text))) {
    return 'explanation does not say available, the decision is available';
  }
  if (!input.isAvailable && (!SAYS_UNAVAILABLE.test(text) || SAYS_AVAILABLE.test(text))) {
    return 'explanation does not say unavailable, the decision is unavailable';
  }

  const allowed = new Set([input.start, input.end]);
  for (const m of text.matchAll(ANY_TIME)) {
    const time = `${m[1].padStart(2, '0')}:${m[2]}`;
    if (!allowed.has(time)) return `explanation names a time (${m[0]}) the request does not contain`;
  }
  return null;
}

// ---------------------------------------------------------------- the deterministic fallback (F4)

// Built only from the validated input. Shown whenever the adapter cannot be trusted.
export function fallbackExplanation(input: ExplainInput): string {
  const { roomLabel: room, start, end } = input;
  switch (input.reasonCode) {
    case 'available':
      return `${room} is available from ${start} to ${end}.`;
    case 'invalid_time':
      return `${room} is unavailable for ${start}–${end} because the time interval is not valid.`;
    case 'past_time':
      return `${room} is unavailable for ${start}–${end} because the start time is not after the current time.`;
    case 'too_long':
      return `${room} is unavailable for ${start}–${end} because a booking cannot be longer than 120 minutes.`;
    case 'room_blocked':
      return `${room} is unavailable for ${start}–${end} because the room is blocked.`;
    case 'overlap':
      return `${room} is unavailable for ${start}–${end} because it overlaps an existing booking.`;
  }
}

// ---------------------------------------------------------------- adapters

// The mock: what a well-behaved model would answer, built from the structured input only.
// No network, no key, no prompt needed.
export const mockAdapter: ExplanationAdapter = async (input) => {
  const { roomLabel: room, start, end } = input;
  const because: Record<ReasonCode, string> = {
    available:
      'it starts in the future, lasts no more than 120 minutes, the room is open and no existing booking overlaps it',
    invalid_time: 'the start must be before the end, within the same day',
    past_time: 'the start time is not after the current time',
    too_long: 'a booking may last at most 120 minutes',
    room_blocked: 'the room is blocked for bookings at the moment',
    overlap: 'the requested time overlaps an existing booking in this room',
  };
  const status = input.isAvailable ? 'is available' : 'is unavailable';
  return { explanation: `${room} ${status} for ${start}–${end}. This is because ${because[input.reasonCode]}.` };
};

// Stands in for a provider that is down or has no key: the page's "Simulate API failure".
export const failingAdapter: ExplanationAdapter = async () => {
  throw new Error('Simulated API failure: the model service is unavailable.');
};

// ---------------------------------------------------------------- the feature

export async function explainAvailability(
  raw: unknown,
  adapter: ExplanationAdapter,
  timeoutMs: number = DEFAULT_TIMEOUT_MS
): Promise<ExplainResult> {
  const checked = validateInput(raw);
  if (!checked.ok) return { status: 'rejected', error: checked.error }; // the adapter is not called
  const input = checked.input;

  const fallback = (fallbackReason: FallbackReason): ExplainResult => ({
    status: 'explained',
    source: 'fallback',
    explanation: fallbackExplanation(input),
    isAvailable: input.isAvailable,
    fallbackReason,
  });

  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timedOut = new Promise<'timeout'>((resolve) => {
    timer = setTimeout(() => {
      controller.abort();
      resolve('timeout');
    }, timeoutMs);
  });

  try {
    // The adapter gets a copy, so it cannot change the decision we return.
    const answer = await Promise.race([adapter({ ...input }, controller.signal), timedOut]);
    if (answer === 'timeout') return fallback('timeout');
    if (validateOutput(answer, input) !== null) return fallback('invalid_output');
    return {
      status: 'explained',
      source: 'model',
      explanation: answer.explanation.trim(),
      isAvailable: input.isAvailable,
    };
  } catch {
    return fallback('error');
  } finally {
    clearTimeout(timer);
  }
}

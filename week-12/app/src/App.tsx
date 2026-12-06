// UI display only: collects the four inputs, calls checkAvailability and shows its three outputs.
// No booking rule lives here (validation.ts and availability.ts hold them). Text is rendered as
// React text nodes, never as HTML.
import { useState } from 'react';
import { CalendarClock, CheckCircle2, DoorClosed, Lock, XCircle } from 'lucide-react';
import { checkAvailability } from './availability';
import {
  BOOKINGS,
  DEFAULT_NOW,
  formatMinutes,
  MAX_DURATION_MINUTES,
  ROOM_LABEL,
  type CheckResult,
} from './contract';

export default function App() {
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [now, setNow] = useState(DEFAULT_NOW);
  const [result, setResult] = useState<CheckResult | null>(null);

  // Any change to the request hides the previous decision, so a stale result is never shown.
  const edit = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
        <header className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white shadow-sm">
            <CalendarClock className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">Smart Campus — {ROOM_LABEL}</h1>
            <p className="text-sm text-slate-500">Check whether the room is free for a start time and a duration.</p>
          </div>
        </header>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
            <h2 className="text-lg font-semibold text-slate-900">Check availability</h2>
            {/* noValidate: the browser's own min/max check blocked the submit for 0, 121 and -5, so the
                contract's invalid_time / too_long never appeared (found running T4 and T5 on the page). */}
            <form
              noValidate
              className="mt-4 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setResult(checkAvailability({ start, durationMinutes, roomBlocked, now, bookings: BOOKINGS }));
              }}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Start time (start)" htmlFor="start">
                  <input id="start" type="time" value={start} onChange={(e) => edit(setStart)(e.target.value)} className="input" />
                </Field>
                <Field label="Duration, minutes (durationMinutes)" htmlFor="duration">
                  <input
                    id="duration"
                    type="number"
                    inputMode="numeric"
                    step={1}
                    min={1}
                    max={MAX_DURATION_MINUTES}
                    value={durationMinutes}
                    onChange={(e) => edit(setDurationMinutes)(e.target.value)}
                    className="input"
                  />
                </Field>
              </div>

              <Field label="Current time (now)" htmlFor="now">
                <input id="now" type="time" value={now} onChange={(e) => edit(setNow)(e.target.value)} className="input" />
              </Field>

              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  id="blocked"
                  type="checkbox"
                  checked={roomBlocked}
                  onChange={(e) => edit(setRoomBlocked)(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-sky-600"
                />
                Room blocked (roomBlocked)
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
              >
                <CheckCircle2 className="h-4 w-4" />
                Check availability
              </button>
            </form>
          </section>

          <section className="space-y-6">
            <ResultCard result={result} />
            <BookingsCard />
          </section>
        </div>

        <footer className="mt-8 text-center text-xs text-slate-400">
          Fictional data only. A check never creates or changes a booking.
        </footer>
      </div>
    </div>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}

function ResultCard({ result }: { result: CheckResult | null }) {
  if (!result) {
    return (
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
        <div className="flex items-center gap-3 text-slate-400">
          <DoorClosed className="h-6 w-6 shrink-0" />
          <p className="text-sm">Enter a start time and a duration, then check availability.</p>
        </div>
      </div>
    );
  }
  const ok = result.isAvailable;
  return (
    <div
      role="status"
      data-testid="result"
      className={`rounded-2xl p-5 shadow-sm ring-1 sm:p-6 ${ok ? 'bg-emerald-50 ring-emerald-200' : 'bg-rose-50 ring-rose-200'}`}
    >
      <div className="flex items-start gap-3">
        {ok ? (
          <CheckCircle2 className="h-7 w-7 shrink-0 text-emerald-600" />
        ) : (
          <XCircle className="h-7 w-7 shrink-0 text-rose-600" />
        )}
        <div className="min-w-0">
          <h3 className={`text-lg font-semibold ${ok ? 'text-emerald-800' : 'text-rose-800'}`}>
            {ok ? 'Available' : 'Unavailable'}
          </h3>
          <p className={`mt-1 text-sm ${ok ? 'text-emerald-700' : 'text-rose-700'}`}>{result.message}</p>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
            <dt className="text-slate-500">isAvailable</dt>
            <dd className="font-mono text-slate-800">{String(result.isAvailable)}</dd>
            <dt className="text-slate-500">reasonCode</dt>
            <dd className="font-mono text-slate-800">{result.reasonCode}</dd>
          </dl>
        </div>
      </div>
    </div>
  );
}

function BookingsCard() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
      <div className="flex items-center gap-2">
        <Lock className="h-4 w-4 text-slate-400" />
        <h3 className="text-base font-semibold text-slate-900">Existing bookings, {ROOM_LABEL} (read-only)</h3>
      </div>
      <ul className="mt-3 divide-y divide-slate-100 rounded-lg ring-1 ring-slate-100" data-testid="bookings">
        {BOOKINGS.map((b) => (
          <li key={b.id} className="flex items-center justify-between px-3 py-2.5 text-sm">
            <span className="font-medium text-slate-700">{b.id}</span>
            <span className="font-mono text-xs text-slate-600">
              {formatMinutes(b.start)}-{formatMinutes(b.end)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

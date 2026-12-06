# Smart Campus — Room A-101 Availability Checker

A small React + TypeScript page (Vite) that tells a student whether the fictional Room A-101 is free
for a start time and a duration. It never creates or changes a booking: the two existing bookings
are fixed, fictional and read-only.

## The rules (in this order)

| # | Reason code | When |
| --- | --- | --- |
| 1 | `invalid_time` | start or "now" is not `HH:MM`, duration is not a whole number ≥ 1, or the booking ends after 24:00 |
| 2 | `past_time` | the start is not after the current time |
| 3 | `too_long` | the duration is more than 120 minutes |
| 4 | `room_blocked` | the room is marked as blocked |
| 5 | `overlap` | the interval overlaps B1 (10:00–11:00) or B2 (14:00–15:00); touching at an endpoint is allowed |
| 6 | `available` | none of the above |

## Requirements

- Node.js 18 or newer (tested with Node 22.14.0) and npm.
- No accounts, keys or `.env` file: everything runs locally with fictional data.

## Setup and commands

```bash
npm ci              # install the exact versions from package-lock.json
npm test            # unit tests (Vitest)
npm run lint        # ESLint
npm run typecheck   # TypeScript, no emit
npm run build       # production build into dist/
npm run dev         # local dev server (http://localhost:5173)
```

## Layout

```
src/contract.ts      fixed data (B1, B2), types, the six reason codes, time helpers
src/validation.ts    rules 1-3
src/availability.ts  rules 4-6, calls validation first
src/App.tsx          the page: display only, no rule lives here
src/booking.ts       earlier (Week 10) start/end rule engine, kept for its tests and explain.ts
src/explain.ts       earlier (Week 11) explanation feature with a mock adapter, not used by the page
src/*.test.ts        Vitest unit tests
```

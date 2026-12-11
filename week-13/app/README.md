# Smart Campus Room Availability Checker

A small React + TypeScript page (Vite) that checks whether the fictional Room A-101 can be booked.
The fixed data: bookings B1 10:00-11:00 and B2 14:00-15:00, current time 09:00. All data is fictional.

## Requirements

- Node.js 18 or newer, and npm (comes with Node.js).

## Setup

From this folder (`week-13/app/`):

```text
npm ci
```

(`npm install` also works; `npm ci` installs exactly the versions in `package-lock.json`.)

## Run the tests

```text
npm test
```

This runs `vitest run`: every `src/*.test.ts` file, once, in the terminal.

## Run the page

```text
npm run dev
```

Then open the address Vite prints (normally http://localhost:5173).

## Where things are

| File | What it does |
| --- | --- |
| `src/contract.ts` | the fixed data, the reason codes and the 120-minute limit |
| `src/validation.ts` | rules 1-3: `invalid_time`, `past_time`, `too_long` and their messages |
| `src/availability.ts` | the whole check, rules 1-6, in order |
| `src/availability.test.ts` | the tests of the check |
| `src/App.tsx` | the page |

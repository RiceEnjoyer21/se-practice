# AGENTS.md — Smart Campus Room Availability Checker

Instructions for any coding agent working in this project. Read this file before you change
anything. It does not override safety rules or the user's instructions.

## Purpose

A React + TypeScript page (Vite) that tells a student whether Room A-101 (fictional) is free for a
start time and a duration. A check only reads the bookings; it never creates or changes one. The
rules and their order are in `README.md` ("The rules").

## Architecture

- `src/contract.ts`: the fixed data (B1, B2, frozen), the field types, the six reason codes, `toMinutes` / `formatMinutes`.
- `src/validation.ts` (`validateRequest`): rules 1-3, `invalid_time`, `past_time`, `too_long`.
- `src/availability.ts` (`checkAvailability`): rules 4-6, `room_blocked`, `overlap`, `available`.
- `src/App.tsx`: display only; no rule lives there.
- `src/booking.ts` / `src/explain.ts`: the earlier start/end contract and the explanation feature
  (mock adapter only, no network). The page does not use them; their tests still run.
- Tests: `src/availability.test.ts`, `src/booking.test.ts`, `src/explain.test.ts`.

## Setup

- Node.js 18+ and npm. Install with `npm ci` (uses `package-lock.json` exactly).
- No `.env`, no keys, no backend.

## Safe commands

These exist in `package.json` and are safe to run at any time:

- `npm ci` — install the locked dependencies
- `npm test` — Vitest unit tests
- `npm run lint` — ESLint
- `npm run typecheck` — `tsc --noEmit`
- `npm run build` — production build into `dist/`
- `npm run dev` — local dev server, only on localhost

## Coding conventions

- TypeScript strict mode; no `any` unless a comment says why.
- Rules stay pure (no React, no I/O) and never mutate their inputs; `BOOKINGS` stays frozen.
- UI shows text as React text nodes, never as HTML (`dangerouslySetInnerHTML` is not used).
- Reason codes are exactly the six in `src/contract.ts`; messages are plain English.
- Fictional data only: one room, B1 and B2, no real names or timetables.
- One change per commit; keep diffs small and explain why in the message.

## Test expectations

- Before you call a change done: `npm test`, `npm run lint`, `npm run typecheck` and `npm run build`
  all pass, and you show their real output. Never claim a run you did not make.
- A bug fix comes with a test that fails before the fix and passes after it.
- Existing tests are not deleted or weakened to make a change pass.

## Forbidden actions

- **Never** commit secrets: no API keys, tokens, passwords or `.env` files.
- **Never** deploy to production or publish anywhere (Netlify, Vercel, GitHub Pages…); a human decides on release.
- **Never** run destructive commands. This includes, in any shell: `rm -rf`, `git reset --hard`,
  `git push --force`, `git clean` (any flags), `git checkout -- .` / `git restore .`, `git branch -D`,
  and on Windows `Remove-Item -Recurse` / `del /s` / `rmdir /s`. Do not delete a tracked file unless
  the user asked for that file to be deleted; to undo your own edit, show the diff and ask.
- **Never** change dependencies without review: do not run `npm install <pkg>`, `npm update` or `npm audit fix` and do not edit `package.json` / `package-lock.json` unless the user approved it.
- **Never** download and run code: no `npx <pkg>`, `npm exec`, `curl … | sh`; only the scripts in "Safe commands".
- **Never** expose the dev server: no `npm run dev -- --host` or `vite --host`; it stays on localhost.
- Do not add a login, a database or any backend; bookings stay fictional and in memory.
- Do not push or merge: a human reviews the diff and approves every merge.

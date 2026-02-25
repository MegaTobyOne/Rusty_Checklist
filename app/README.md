# Rotating Leadership Checklist App

Small web app for running a fortnightly leadership cycle without spreadsheet chaos.

## What this does

- Tracks cycle metadata (leader + start/end dates)
- Lets you tick checklist items + add notes
- Captures end-of-cycle ratings + improvement note
- Shows summary with export options (PNG + print/PDF)
- Saves cycle history locally in your browser
- Includes light/dark mode (dark mode has full cyberpunk terminal vibes)

## Important heads-up

This app is **local-only** right now. Data is stored in browser `localStorage`.

Please do **not** type or store sensitive/confidential/regulatory info.

## Quick start

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Useful scripts

```bash
npm run dev        # start local dev server
npm test           # run tests once
npm run test:watch # run tests in watch mode
npm run build      # production build
npm run preview    # preview built app
```

## Testing setup

- Vitest
- React Testing Library
- jsdom

Current tests cover core app flow, storage behavior, and theme toggle persistence.

## VS Code helpers (from repo root)

There are launch/task configs at repo root:

- `.vscode/launch.json` for app + vitest debugging
- `.vscode/tasks.json` for app commands + branch workflow helpers

## Branch strategy

Check `../BRANCH_STRATEGY.md` for the workflow (short-lived feature/fix/chore branches, rebase onto `main`, squash merge).

## Deploy to production (Vercel)

See `../VERCEL_DEPLOY.md` for the full setup guide.

## Stack

- React + TypeScript + Vite
- `html-to-image` for PNG export
- Browser `localStorage` persistence

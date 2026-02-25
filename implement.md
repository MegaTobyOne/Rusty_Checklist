# Implementation Plan — Rotating Leadership Checklist (React + TypeScript + Vercel)

## 1) Goal
Build a simple internal web app that supports rotating leadership cycles with:
- Customizable checklist items (add/remove/edit)
- Full local history of cycles
- Image export of cycle summary
- No login/auth for MVP

## 2) Delivery Approach
Use a phased MVP-first approach:
1. Core app shell and state model
2. Checklist + cycle metadata
3. Evaluation + summary
4. Image export + history
5. Polish, accessibility, deployment

## 3) Recommended Stack
- Framework: React + TypeScript + Vite
- State: React state + utility persistence layer
- Persistence: `localStorage`
- Routing: React Router (optional, can be single-page with sections)
- Image export: `html-to-image` (or `dom-to-image-more`) + download utility
- Host: Vercel (static)

## 4) Proposed App Structure

```text
src/
  app/
    App.tsx
    routes.tsx (optional)
  components/
    CycleForm.tsx
    ChecklistEditor.tsx
    ChecklistList.tsx
    EvaluationForm.tsx
    SummaryCard.tsx
    HistoryList.tsx
    ConfirmDialog.tsx
  model/
    types.ts
    defaults.ts
  state/
    useAppState.ts
  services/
    storage.ts
    exportImage.ts
  styles/
    app.css
```

## 5) Data Model (TypeScript)

```ts
type ChecklistItem = {
  id: string;
  title: string;
  notes: string;
  completed: boolean;
};

type Evaluation = {
  teamEngagement: number | null;
  leaderConfidence: number | null;
  teamProductivity: number | null;
  teamFeedback: number | null;
  cycleEfficiency: number | null;
  problemResolution: number | null;
  improvementNote: string;
};

type Cycle = {
  id: string;
  leaderName: string;
  startDate: string;
  endDate: string;
  checklist: ChecklistItem[];
  evaluation: Evaluation;
  createdAt: string;
  updatedAt: string;
};

type AppData = {
  currentCycleId: string | null;
  cycles: Cycle[];
};
```

## 6) Feature Plan

### Phase 1 — Project Setup
- Initialize Vite React TypeScript app.
- Add ESLint/Prettier defaults (optional but recommended).
- Add base layout and basic style tokens.

### Phase 2 — Current Cycle Workflow
- Build cycle metadata form (leader, start, end).
- Load default checklist when creating first cycle.
- Build checklist tick/untick UI.
- Add progress indicator (`x / total`).
- Persist all changes to localStorage.

### Phase 3 — Checklist Customization
- Add controls to:
  - add checklist item
  - edit checklist title
  - remove checklist item
- Prevent empty item titles on save.
- Keep item order stable (simple up/down controls optional).

### Phase 4 — Evaluation + Summary
- Add six 1–5 rating fields and improvement note.
- Build summary panel showing:
  - cycle metadata
  - completion stats
  - checklist status + notes
  - evaluation scores

### Phase 5 — Export + History
- Add image export button to summary panel.
- Implement DOM-to-image capture for summary card.
- Store completed cycles in local history list.
- Add "Start Next Cycle" action:
  - creates new cycle from current checklist template
  - keeps historical cycles intact
  - switches active cycle

### Phase 6 — UX, Accessibility, and Reliability
- Keyboard-focus states and form labels.
- Confirmation dialogs for destructive actions (delete item, reset).
- Empty/loading states.
- LocalStorage migration guard (version key).

### Phase 7 — Deploy to Vercel
- Push repo to GitHub.
- Import project in Vercel.
- Build command: `npm run build`
- Output directory: `dist`
- Validate deployed URL on desktop/mobile.

## 7) Acceptance Criteria

### Functional
- User can create and edit checklist items.
- User can complete checklist and add notes.
- User can enter cycle metadata and evaluation scores.
- User can export summary as an image.
- User can view all previous cycles locally.
- Data survives browser refresh.

### Non-Functional
- Initial load is fast on modern browser.
- No backend required.
- Usable on laptop and mobile widths.

## 8) Risks and Mitigations
- LocalStorage limits for large history: keep payload compact; optionally add manual export/clear later.
- Image export inconsistencies across browsers: test Chrome + Edge + Safari.
- Accidental data loss: add confirm steps and optional JSON backup in later iteration.

## 9) Suggested Build Timeline (5–7 Days)
- Day 1: Setup + data model + current cycle UI
- Day 2: Checklist customization + persistence
- Day 3: Evaluation + summary
- Day 4: Image export + cycle history
- Day 5: QA, polish, deploy to Vercel
- Day 6–7 (buffer): team feedback and fixes

## 10) Immediate Next Actions
1. Scaffold project (`npm create vite@latest`).
2. Implement data model and localStorage service first.
3. Build cycle form + checklist before evaluation/export.
4. Deploy first usable version early (even before export) for team feedback.

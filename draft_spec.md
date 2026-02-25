# Rotating Leadership Checklist App (MVP Spec)

## 1) Product Goal
Create a very simple web app to guide the current rotating leader through a fortnightly leadership playbook.

The app should:
- Show a fixed checklist of leadership actions.
- Let the leader tick off completed actions during the cycle.
- Show a completion summary at the end of the cycle.
- Support quick evidence capture (export/print view suitable for screenshot).

This is a lightweight guidance tool, not a full project management system.

## 2) Context
Each fortnight, one person leads Cyber LT activities (meetings, CISO planner oversight, delivery escalation). The app reduces uncertainty by making responsibilities explicit and repeatable.

## 3) Users
- Primary user: Current rotating leader.
- Secondary users: Team members and next rotating leader (viewing handover summary).

## 4) Scope

### In Scope (MVP)
- Single-page checklist app.
- Fixed default playbook checklist.
- Tick/untick checklist items.
- Optional notes per checklist item (short text).
- Cycle metadata capture (leader name, cycle start date, cycle end date).
- End-of-cycle summary screen with:
	- completed items count,
	- incomplete items list,
	- evaluation inputs,
	- print-friendly layout for screenshot/PDF export.
- Local-only data persistence in browser (`localStorage`).

### Out of Scope (MVP)
- User accounts and authentication.
- Multi-user collaboration in real time.
- Server-side database.
- Integrations with Jira/ADO/Slack/Teams.
- Advanced analytics dashboards.

## 5) Playbook Checklist (Initial Content)
1. Prepare for meetings — review backlog, identify key priorities/blockers.
2. Facilitate stand-up — keep focused, ensure all voices are heard, capture follow-ups.
3. Update task/sprint board — add/assign items and keep board current.
4. Check blockers — follow up impediments, escalate, and remove obstacles.
5. Communicate progress — share updates with stakeholders/team.
6. Encourage collaboration — foster peer support and open communication.
7. Prepare handover — document key points and brief next leader.

## 6) Evaluation Model (Per Cycle)
Capture quick retrospective ratings (1–5 scale) for:
1. Team Engagement
2. Leader Confidence
3. Team Productivity
4. Team Feedback
5. Cycle Efficiency
6. Problem Resolution

Optional text note: “What should we improve next cycle?”

## 7) Core User Flow
1. User opens app and starts/continues current cycle.
2. User enters cycle metadata (leader, dates).
3. User works through checklist and marks items done.
4. User adds optional notes and evaluation ratings at end of cycle.
5. User opens summary view and exports by print-to-PDF or screenshot.
6. User resets checklist for next cycle (with confirmation).

## 8) Functional Requirements

### Checklist
- Display all 7 playbook items with checkbox state.
- Persist checkbox state locally across browser refreshes.
- Show progress indicator (e.g., `x / 7 complete`).

### Cycle Metadata
- Fields: leader name, cycle start date, cycle end date.
- Persist locally and show in summary.

### Notes
- Allow short free-text notes per checklist item.
- Persist locally.

### Evaluation
- Six numeric ratings (1–5).
- One optional free-text improvement note.
- Persist locally.

### Summary / Export
- Read-only summary page of cycle details, checklist completion, notes, and ratings.
- Print-friendly styling (`window.print`) for PDF export and screenshots.

### Reset
- “Start next cycle” action clears checklist and evaluation data.
- Confirmation step required before clearing data.

## 9) Non-Functional Requirements
- Fast load and responsive on laptop/mobile.
- Accessible enough for keyboard use and basic screen-reader labeling.
- No backend required for MVP deployment.
- Deployable as static site on Vercel.

## 10) Suggested Tech Stack
- Frontend: React + TypeScript + Vite.
- Styling: simple CSS (or minimal utility framework if needed).
- Persistence: browser `localStorage`.
- Hosting: Vercel static deployment.

## 11) MVP Success Criteria
- A leader can complete a full fortnight cycle using the app without external instructions.
- Checklist completion and ratings persist between sessions on the same browser.
- End-of-cycle summary can be exported in under 1 minute.
- Team can use output as handover evidence for the next cycle.

## 12) Open Questions
- Should checklist item text be editable by users, or fixed for MVP?
- Should historical cycles be stored locally, or only current cycle?
- Is a “single overall score” needed in addition to six indicators?
- Should export be PDF-only (print) or include image download?
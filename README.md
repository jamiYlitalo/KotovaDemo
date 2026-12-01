# Cleaning Shift Dispatcher Demo

A browser-based demo for handling sudden employee absences in cleaning shift
planning. It combines a React/TypeScript user interface with a Node.js REST API
and SQLite persistence.

This project was created for a Software Developer Trainee recruitment assignment.

## Problem

Cleaning companies must react quickly when an employee reports an unexpected
absence. The dispatcher needs to update the shift, find an available replacement,
and record the reassignment while minimizing disruption.

The demo implements this workflow and includes one exception scenario:

- a normal shift may show replacement candidates;
- for `Factory C`, no automatic replacement is offered and supervisor action is required.

## Features

- Display scheduled cleaning shifts.
- Report employee absences and enter a reason.
- Store absences in SQLite.
- Mark shifts as `Absent`.
- Retrieve replacement candidates from SQLite.
- Reassign an available candidate to a shift.
- Mark reassigned shifts as `Reassigned`.
- Demonstrate manual handling when no suitable replacement is available.

## Workflow

1. Open the shift list.
2. Select **Report absence** for an employee.
3. Enter an absence reason and confirm.
4. The API records the absence and marks the shift as `Absent`.
5. Available replacement candidates are displayed for normal sites.
6. Assign a replacement employee.
7. The API updates the shift and stores the replacement assignment.

For `Factory C`, the API returns no candidate and the UI shows a warning:

> No suitable replacement found. Manual supervisor action required.

## Technology choices

- React 19 and TypeScript for the browser UI.
- Vite for development and production builds.
- Material UI and Emotion for components and styling.
- Node.js for the REST API.
- Node's built-in SQLite support for local persistence.
- No third-party database server or external account is required.

The exception and data matching behavior is intentionally kept small and
transparent so that the demo can be explored without setup or real-world systems.

## Project structure

```text
src/
  components/       Shift table, absence dialog, and replacement UI
  data/             Legacy mock data retained for reference
  types/            Shared frontend TypeScript types
  App.tsx           Application state and API integration
  main.tsx          React entry point

server/
  index.mjs         REST API and SQLite schema/seed logic
  data/             Runtime SQLite database, excluded from git
```

## Running locally

Requirements:

- Node.js 24 or newer
- npm

Install dependencies:

```powershell
npm install
```

Start the frontend and API together:

```powershell
npm run dev:full
```

Open the address printed by Vite, normally `http://localhost:5173`.

The API runs at `http://localhost:3001`. The SQLite database is created
automatically at `server/data/dispatch.sqlite`.

The sample names, sites, shifts, candidates, absences, and replacement
assignments are fictional and only use demo data.

## API

- `GET /api/shifts`
- `POST /api/shifts/:id/absence`
- `POST /api/shifts/:id/assign`

Example absence request:

```json
POST /api/shifts/1/absence
{
  "reason": "Sick leave"
}
```

Example assignment request:

```json
POST /api/shifts/1/assign
{
  "candidateId": 1
}
```

## Testing

Validation commands:

```powershell
npm run build
npm run lint
```

Manual browser/API checks cover:

- loading initial shifts;
- reporting an absence;
- storing and returning the absence state;
- showing available and unavailable candidates;
- assigning a replacement;
- displaying the Factory C exception;
- rejecting unavailable candidates through the API.

The successful production build was verified with `npm run build`.

## Limitations and future improvements

- The demo does not include authentication or authorization.
- It has no external workforce-management integration.
- Candidate matching is simplified and site/candidate rules are demo logic.
- UI updates are not synchronized across multiple browser sessions.
- The runtime SQLite database is local to the server process.
- Mock TypeScript data remains in the repository for reference but is no longer
  the primary runtime data source.

Possible production improvements include authentication, role-based dispatch
permissions, real-time updates, richer skills and availability matching,
notification integration, automated tests, migration tooling, and deployment
of the API and database.

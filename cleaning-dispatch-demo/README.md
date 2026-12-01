# Cleaning Shift Dispatcher

This demo helps a cleaning-company dispatcher handle sudden employee absences.
It has a React and Material UI frontend plus a Node.js REST API and a local SQLite
database.

## Run locally

Requirements:

- Node.js 24 or newer

Install dependencies:

```powershell
npm install
```

Start the frontend and API together:

```powershell
npm run dev:full
```

Open the Vite address printed in the terminal, normally
`http://localhost:5173`.

The API runs at `http://localhost:3001`. The SQLite database is stored at
`server/data/dispatch.sqlite`; this demo database is not committed to source control.

## Workflow

1. A shift is displayed in the table.
2. The dispatcher reports an absence and enters a reason.
3. The absence is stored in SQLite and the shift changes to `Absent`.
4. For normal sites, available replacement candidates are retrieved from SQLite.
5. Assigning a candidate updates the shift and writes a replacement record.
6. Factory C demonstrates the exception case: no automatic candidate is offered,
   requiring supervisor intervention.

## API

- `GET /api/shifts`
- `POST /api/shifts/:id/absence`
- `POST /api/shifts/:id/assign`

## Validation

```powershell
npm run build
npm run lint
```

The sample names, sites, shifts, and candidates are fictional. The application has
no authentication, external integrations, or real personnel data. It is intended as
a self-contained developer-trainee demo.

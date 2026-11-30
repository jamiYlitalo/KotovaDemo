# Cleaning Shift Dispatcher Demo

A browser-based demo application for managing cleaning service shifts and handling employee absences.

This project was created as part of a recruitment assignment for a Software Developer Trainee role focused on automation and integrations.

---

## Problem

Cleaning companies often need to react quickly when an employee reports an unexpected absence. Supervisors must identify available replacement workers, verify availability, and reassign shifts while minimizing disruption to customers.

This demo focuses on simplifying that workflow.

---

## Features

- View scheduled cleaning shifts
- Report employee absences
- Mark shifts as absent
- Display suggested replacement employees
- Reassign shifts to available workers
- Handle a business exception scenario where no replacement is available

---

## Example Workflow

1. Open the shift list.
2. Select **Report Absence** for an employee.
3. Confirm the absence.
4. The system marks the shift as **Absent**.
5. Available replacement candidates are displayed.
6. Assign a replacement employee.
7. The shift status changes to **Reassigned**.

### Exception Scenario

For certain shifts, no suitable replacement worker is available.

The application displays:

> No suitable replacement found. Manual supervisor action required.

This demonstrates handling of an operational exception case.

---

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Material UI

### Data

- Mock data stored in TypeScript files

---

## Project Structure

```text
src/
│
├── components/
│   ├── ShiftTable.tsx
│   ├── AbsenceDialog.tsx
│   └── ReplacementCandidates.tsx
│
├── data/
│   ├── mockShifts.ts
│   └── mockCandidates.ts
│
├── types/
│   ├── Shift.ts
│   └── ReplacementCandidate.ts
│
├── App.tsx
└── main.tsx

import { Container, Typography } from "@mui/material";
import { Chip } from "@mui/material";
import { Alert } from "@mui/material";
import { useState } from "react";

import ShiftTable from "./components/ShiftTable";
import { mockShifts } from "./data/mockShifts";
import type { Shift } from "./types/Shift";
import AbsenceDialog from "./components/AbsenceDialog";

import ReplacementCandidates from "./components/ReplacementCandidates";
import { mockCandidates } from "./data/mockCandidates";
import type { ReplacementCandidate } from "./types/ReplacementCandidates.ts";

function App() {
  const [shifts, setShifts] =
    useState<Shift[]>(mockShifts);

  const [selectedShift, setSelectedShift] =
  useState<Shift | null>(null);

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const handleAbsence = (shift: Shift) => {
    setSelectedShift(shift);
    setDialogOpen(true);
  };

  //Get the replacement candidates for the absent shift
  const [showCandidates, setShowCandidates] =
    useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");  

  const handleConfirmAbsence = (reason: string) => {
    if (!selectedShift) return;

    setShifts((currentShifts) =>
      currentShifts.map((shift) =>
        shift.id === selectedShift.id
          ? {
              ...shift,
              status: "Absent",
            }
          : shift
      )
    );
    // Simulating a scenario where no suitable replacement candidates are found for a specific site (e.g., "Factory C")
    if (selectedShift.site === "Factory C") {
      setErrorMessage(
        "No suitable replacement found. Manual supervisor action required."
      );

      setShowCandidates(false);
    } else {
      setErrorMessage("");
      setShowCandidates(true);
    }
    setDialogOpen(false);
  };

  // Handle the assignment of a replacement candidate to the absent shift
  const handleAssignReplacement = (
    candidate: ReplacementCandidate
  ) => {
    if (!selectedShift) return;

    setShifts((currentShifts) =>
      currentShifts.map((shift) =>
        shift.id === selectedShift.id
          ? {
              ...shift,
              employee: candidate.name,
              status: "Reassigned",
            }
          : shift
      )
    );

    setShowCandidates(false);
  };

  

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Cleaning Shift Dispatcher
      </Typography>

      <ShiftTable
        shifts={shifts}
        onReportAbsence={handleAbsence}
      />

      <AbsenceDialog
        open={dialogOpen}
        shift={selectedShift}
        onClose={() => setDialogOpen(false)}
        onConfirm={handleConfirmAbsence}
      />

      {showCandidates && (
        <ReplacementCandidates
          candidates={mockCandidates}
          onAssign={handleAssignReplacement}
        />
      )}

      {errorMessage && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          {errorMessage}
        </Alert>
      )}
    </Container>
  );
}

export default App;
import { Alert, CircularProgress, Container, Typography } from "@mui/material";
import { useEffect, useState } from "react";

import ShiftTable from "./components/ShiftTable";
import type { Shift } from "./types/Shift";
import AbsenceDialog from "./components/AbsenceDialog";

import ReplacementCandidates from "./components/ReplacementCandidates";
import type { ReplacementCandidate } from "./types/ReplacementCandidates.ts";

function App() {
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [candidates, setCandidates] = useState<ReplacementCandidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [selectedShift, setSelectedShift] = useState<Shift | null>(null);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [showCandidates, setShowCandidates] = useState(false);

  const handleAbsence = (shift: Shift) => {
    setSelectedShift(shift);
    setDialogOpen(true);
  };

  useEffect(() => {
    fetch("/api/shifts")
      .then((response) => {
        if (!response.ok) throw new Error("Vuorojen lataus epäonnistui.");
        return response.json();
      })
      .then((data: Shift[]) => setShifts(data))
      .catch((error: Error) => setErrorMessage(error.message))
      .finally(() => setLoading(false));
  }, []);

  const handleConfirmAbsence = async (reason: string) => {
    if (!selectedShift) return;

    try {
      const response = await fetch(`/api/shifts/${selectedShift.id}/absence`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason }),
      });
      if (!response.ok) throw new Error("Poissaolon tallennus epäonnistui.");

      const result = await response.json();
      setShifts((current) =>
        current.map((shift) =>
          shift.id === selectedShift.id ? { ...shift, status: "Absent" } : shift
        )
      );

      if (!result.candidates.length) {
        setErrorMessage("No suitable replacement found. Manual supervisor action required.");
        setCandidates([]);
        setShowCandidates(false);
      } else {
        setErrorMessage("");
        setCandidates(result.candidates);
        setShowCandidates(true);
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Poissaolon tallennus epäonnistui.");
    }
    setDialogOpen(false);
  };

  const handleAssignReplacement = async (
    candidate: ReplacementCandidate
  ) => {
    if (!selectedShift) return;

    try {
      const response = await fetch(`/api/shifts/${selectedShift.id}/assign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ candidateId: candidate.id }),
      });
      if (!response.ok) {
        const body = await response.json();
        throw new Error(body.error || "Korvaajan määritys epäonnistui.");
      }

      setShifts((current) =>
        current.map((shift) =>
          shift.id === selectedShift.id
            ? { ...shift, employee: candidate.name, status: "Reassigned" }
            : shift
        )
      );
      setShowCandidates(false);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Korvaajan määritys epäonnistui.");
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Cleaning Shift Dispatcher
      </Typography>

      {loading && <CircularProgress />}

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
          candidates={candidates}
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
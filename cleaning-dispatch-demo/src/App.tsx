import { Container, Typography } from "@mui/material";
import { useState } from "react";

import ShiftTable from "./components/ShiftTable";
import { mockShifts } from "./data/mockShifts";
import type { Shift } from "./types/Shift";
import AbsenceDialog from "./components/AbsenceDialog";

function App() {
  const [shifts] = useState<Shift[]>(mockShifts);

  const [selectedShift, setSelectedShift] =
  useState<Shift | null>(null);

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const handleAbsence = (shift: Shift) => {
    setSelectedShift(shift);
    setDialogOpen(true);
  };

  const handleConfirmAbsence = (reason: string) => {
    console.log("Employee absent");
    console.log(selectedShift);
    console.log("Reason:", reason);

    setDialogOpen(false);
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
    </Container>
  );
}

export default App;
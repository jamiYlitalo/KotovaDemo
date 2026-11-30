import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  TextField,
} from "@mui/material";
import { useState } from "react";
import type { Shift } from "../types/Shift";

interface AbsenceDialogProps {
  open: boolean;
  shift: Shift | null;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}

export default function AbsenceDialog({
  open,
  shift,
  onClose,
  onConfirm,
}: AbsenceDialogProps) {
  const [reason, setReason] = useState("");

  const handleConfirm = () => {
    onConfirm(reason);
    setReason("");
  };

  if (!shift) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle>
        Report Employee Absence
      </DialogTitle>

      <DialogContent>
        <Typography sx={{ mt: 1 }}>
          Employee: <strong>{shift.employee}</strong>
        </Typography>

        <Typography>
          Site: <strong>{shift.site}</strong>
        </Typography>

        <Typography>
          Time:{" "}
          <strong>
            {shift.startTime} - {shift.endTime}
          </strong>
        </Typography>

        <TextField
          label="Reason"
          multiline
          rows={3}
          fullWidth
          margin="normal"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="e.g. Sick leave"
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          color="warning"
          onClick={handleConfirm}
        >
          Confirm Absence
        </Button>
      </DialogActions>
    </Dialog>
  );
}
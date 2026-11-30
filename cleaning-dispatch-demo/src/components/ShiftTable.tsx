import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
} from "@mui/material";

import type { Shift } from "../types/Shift";

interface Props {
  shifts: Shift[];
  onReportAbsence: (shift: Shift) => void;
}

export default function ShiftTable({
  shifts,
  onReportAbsence,
}: Props) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Employee</TableCell>
          <TableCell>Site</TableCell>
          <TableCell>Time</TableCell>
          <TableCell>Status</TableCell>
          <TableCell />
        </TableRow>
      </TableHead>

      <TableBody>
        {shifts.map((shift) => (
          <TableRow key={shift.id}>
            <TableCell>{shift.employee}</TableCell>

            <TableCell>{shift.site}</TableCell>

            <TableCell>
              {shift.startTime} - {shift.endTime}
            </TableCell>

            <TableCell>{shift.status}</TableCell>

            <TableCell>
              <Button
                variant="contained"
                color="warning"
                onClick={() => onReportAbsence(shift)}
              >
                Report absence
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
import type { Shift } from "../types/Shift.ts";

export const mockShifts: Shift[] = [
  {
    id: 1,
    employee: "Anna",
    site: "Office A",
    startTime: "06:00",
    endTime: "10:00",
    status: "Assigned",
  },
  {
    id: 2,
    employee: "Mikko",
    site: "Store B",
    startTime: "08:00",
    endTime: "12:00",
    status: "Assigned",
  },
  {
    id: 3,
    employee: "Laura",
    site: "Factory C",
    startTime: "07:00",
    endTime: "11:00",
    status: "Assigned",
  },
];
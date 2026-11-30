export interface Shift {
  id: number;
  employee: string;
  site: string;
  startTime: string;
  endTime: string;
  status: "Assigned" | "Absent" | "Reassigned";
}
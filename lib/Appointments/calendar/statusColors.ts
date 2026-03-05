import { SlotStatus } from "./calendarTypes"

export const statusColors: Record<SlotStatus, string> = {
  empty: "#FFFFFF",
  reserved: "#0F93E9",
  completed: "#0EA5B0",
  didNotCome: "#7B3AEB",
  freeze: "#E2E2E2",
  deleted: "#F43F5E",
}
export type SlotStatus = "empty" | "reserved" | "completed" | "didNotCome" | "freeze" | "deleted"

export type PlaceType = "hospital" | "clinic" | "center"

export type CalendarSlot = {
  id: string
  day: string
  time: string
  status: SlotStatus
  patientName?: string
  patientPhone?: string
  place?: PlaceType
}





"use client"

import { useState } from "react"
import { CalendarSlot, PlaceType } from "@/lib/Appointments/calendar/calendarTypes"
import { Button } from "@/components/ui/button"
import AppointmentDialog from "./AppointmentDialog"

type Props = {
  slot: CalendarSlot
  onAddAppointment: (id: string, name: string, place: PlaceType) => void
  onFreeze: (id: string) => void
}

export default function SlotPopover({
  slot,
  onAddAppointment,
  onFreeze,
}: Props) {

  const [openDialog, setOpenDialog] = useState(false)

  return (
    <div className="flex flex-col gap-2">

      <Button
        size="sm"
        onClick={() => setOpenDialog(true)}
      >
        Add Appointment
      </Button>

      <Button
        size="sm"
        variant="outline"
        onClick={() => onFreeze(slot.id)}
      >
        Freeze Time
      </Button>

      <AppointmentDialog
        open={openDialog}
        setOpen={setOpenDialog}
        slot={slot}
        onAddAppointment={onAddAppointment}
      />

    </div>
  )
}
"use client"

import React, { useState } from "react"
import { statusColors } from "@/lib/Appointments/statusColors"
import EmptySlotPopover from "./popovers/EmptySlotPopover"
import AppointmentPopover from "./popovers/AppointmentPopover"

// Appointment interface
export interface Appointment {
  id: string
  patientName: string
  patientMobile: string
  status: string
  time: string
  place: string
  date: Date
}

interface Props {
  appointment: Appointment | null
  onAdd?: () => void
  onFreeze?: () => void
  onStatusChange?: (status: string) => void
  onDelete?: () => void
}

export default function AppointmentSlot({
  appointment,
  onAdd,
  onFreeze,
  onStatusChange,
  onDelete,
}: Props) {
  const [open, setOpen] = useState(false)

  const handleClick = () => setOpen((prev) => !prev)

  return (
    <div
      className="w-full h-14 border-b border-gray-200 relative cursor-pointer"
      onClick={handleClick}
    >
      {/* Colored rectangle or empty slot */}
      {appointment ? (
        <div
          className={`w-full h-full rounded-md text-white flex items-center justify-center ${
            statusColors[appointment.status] || "bg-gray-400"
          }`}
        >
          <span className="px-1 text-sm">{appointment.patientName}</span>
        </div>
      ) : (
        <div className="w-full h-full" /> // empty slot
      )}

      {/* Popover only appears when clicked */}
      {open && appointment && (
        <div
          className="absolute z-50 top-0 left-full bg-white border shadow-lg p-2 min-w-[200px]"
          dir="rtl"
        >
          <AppointmentPopover
            patientName={appointment.patientName}
            patientMobile={appointment.patientMobile}
            status={appointment.status}
            onComplete={() => onStatusChange && onStatusChange("مكتمل")}
            onDidNotCome={() => onStatusChange && onStatusChange("لم_يحضر")}
            onDelete={() => onDelete && onDelete()}
            onFreezeTime={() => onFreeze && onFreeze()}
          />
        </div>
      )}

      {/* Empty slot popover */}
      {open && !appointment && (
        <div
          className="absolute z-50 top-0 left-full bg-white border shadow-lg p-2 min-w-[200px]"
          dir="rtl"
        >
          <EmptySlotPopover
            time="فارغ"
            onAddAppointment={() => onAdd && onAdd()}
            onFreezeTime={() => onFreeze && onFreeze()}
          />
        </div>
      )}
    </div>
  )
}
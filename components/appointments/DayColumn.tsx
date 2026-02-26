"use client"

import React from "react"
import AppointmentSlot, { Appointment } from "./AppointmentSlot"

interface Props {
  date: Date
  dayName: string
  appointments: Appointment[]
  placeFilter: string
  holidayDays: Date[]
  onMiniCalendarOpen: () => void
  onHolidayConflict: () => void

  onAdd?: (time: string) => void
  onFreeze?: (time: string) => void
  onStatusChange?: (id: string, status: string) => void
  onDelete?: (id: string) => void
}

// Generate 30-min time slots from 8:00 to 18:00
const generateTimeSlots = () => {
  const slots: string[] = []
  for (let hour = 8; hour < 18; hour++) {
    slots.push(`${hour}:00`)
    slots.push(`${hour}:30`)
  }
  return slots
}

export default function DayColumn({
  date,
  dayName,
  appointments,
  placeFilter,
  holidayDays,
  onMiniCalendarOpen,
  onHolidayConflict,
  onAdd,
  onFreeze,
  onStatusChange,
  onDelete,
}: Props) {
  const timeSlots = generateTimeSlots()

  return (
    <div className="flex-1 border-l border-gray-200 min-w-[120px]">
      {/* Day header */}
      <div className="text-center font-bold bg-gray-100 p-1">{dayName}</div>

      {/* Time slots */}
      <div className="flex flex-col">
        {timeSlots.map((time) => {
          // Find appointment for this time, filtered by place
          const slotAppointment = appointments.find(
            (app) => app.time === time && (placeFilter === "الكل" || app.place === placeFilter)
          )

          return (
            <AppointmentSlot
              key={time}
              appointment={slotAppointment ?? null}
              onAdd={() => onAdd && onAdd(time)}
              onFreeze={() => onFreeze && onFreeze(time)}
              onStatusChange={(status) =>
                slotAppointment && onStatusChange && onStatusChange(slotAppointment.id, status)
              }
              onDelete={() =>
                slotAppointment && onDelete && onDelete(slotAppointment.id)
              }
            />
          )
        })}
      </div>
    </div>
  )
}
"use client"

import React, { useState } from "react"
import DayColumn from "./DayColumn"
import { fakeAppointments } from "@/data/fakeAppointments"

export default function BigCalendar() {
  const [placeFilter, setPlaceFilter] = useState("الكل")
  const [holidayDays, setHolidayDays] = useState<Date[]>([])
  const [miniCalendarOpen, setMiniCalendarOpen] = useState(false)
  const [holidayDialogOpen, setHolidayDialogOpen] = useState(false)

  // Generate 30-min time slots from 8:00 to 18:00
  const timeSlots: string[] = []
  for (let hour = 8; hour < 18; hour++) {
    timeSlots.push(`${hour}:00`)
    timeSlots.push(`${hour}:30`)
  }

  // Get current week: Saturday → Friday
  const getCurrentWeekDays = () => {
    const today = new Date()
    const dayOfWeek = today.getDay() // 0=Sunday, 6=Saturday

    // Find the most recent Saturday
    const saturday = new Date(today)
    saturday.setDate(today.getDate() - ((dayOfWeek + 1) % 7))
 
    const days = []
    const dayNames = ["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"]

    for (let i = 0; i < 7; i++) {
      const date = new Date(saturday)
      date.setDate(saturday.getDate() + i)
      days.push({ date, name: dayNames[i] })
    }
    return days
  }

  const weekDays = getCurrentWeekDays()

  return (
    <div className="flex w-full overflow-auto bg-white">
      {/* Time column */}
      <div className="w-16 border-r border-gray-200">
        {timeSlots.map((time) => (
          <div
            key={time}
            className="h-14 flex items-center justify-end pr-1 text-sm text-gray-600"
          >
            {time}
          </div>
        ))}
      </div>

      {/* Day columns */}
      {weekDays.map((day) => (
        <DayColumn
          key={day.date.toDateString()}
          date={day.date}
          dayName={day.name}
          appointments={fakeAppointments.filter(
            (app) => app.date.toDateString() === day.date.toDateString()
          )}
          placeFilter={placeFilter}
          holidayDays={holidayDays}

          // Required props
          onMiniCalendarOpen={() => setMiniCalendarOpen(true)}
          onHolidayConflict={() => setHolidayDialogOpen(true)}

          // Appointment actions
          onAdd={(time) => console.log("Add appointment at", time, day.date)}
          onFreeze={(time) => console.log("Freeze slot at", time, day.date)}
          onStatusChange={(id, status) =>
            console.log("Change status", id, status)
          }
          onDelete={(id) => console.log("Delete appointment", id)}
        />
      ))}
    </div>
  )
}
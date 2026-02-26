// app/dashboard/appointments/page.tsx
"use client"

import { useReducer } from "react"
import { calendarReducer, initialState } from "./calendarReducer"

import AppointmentHeader from "@/components/appointments/AppointmentHeader"
import StatusBadges from "@/components/appointments/StatusBadges"
import BigCalendar from "@/components/appointments/BigCalendar"

export default function AppointmentsPage() {

  const [state, dispatch] = useReducer(calendarReducer, initialState)

  return (
    <div dir="rtl" className="p-10 space-y-4">

      <AppointmentHeader
        dispatch={dispatch}
        currentDate={state.currentDate}
        placeFilter={state.placeFilter}
      />

      <StatusBadges state={state} dispatch={dispatch} />

      <BigCalendar
        currentDate={state.currentDate}
        activeStatuses={state.activeStatuses}
        placeFilter={state.placeFilter}
        holidayMode={state.holidayMode}
        holidayDays={state.holidayDays}
        setHolidayDays={(days: Date[]) =>
          dispatch({ type: "SET_HOLIDAY_DAYS", payload: days })
        }
      />

    </div>
  )
}
"use client"

import { Button } from "@/components/ui/button"
import { ChevronRight, ChevronLeft } from "lucide-react"
import { getWeekRange } from "@/lib/Appointments/days"

export default function DayNavigator({ dispatch, currentDate }: any) {

  const range = getWeekRange(currentDate)

  return (
    <div className="flex items-center gap-3">

      <Button
        size="icon"
        variant="outline"
        onClick={() => dispatch({ type: "NEXT_WEEK" })}
      >
        <ChevronRight />
      </Button>

      <span className="font-bold">{range}</span>

      <Button
        size="icon"
        variant="outline"
        onClick={() => dispatch({ type: "PREV_WEEK" })}
      >
        <ChevronLeft />
      </Button>

    </div>
  )
}
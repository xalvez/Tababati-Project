"use client"

import { useState } from "react"
import { DateRange, Range } from "react-date-range"
import { addDays, startOfToday } from "date-fns"
import "react-date-range/dist/styles.css"
import "react-date-range/dist/theme/default.css"

interface CalendarRangeSelectorProps {
  onConfirm?: (range: { start: Date; end: Date }, type: string, other?: string) => void
}

export default function CalendarRangeSelector({ onConfirm }: CalendarRangeSelectorProps) {
  const [range, setRange] = useState<Range[]>([
    { startDate: new Date(), endDate: new Date(), key: "selection" },
  ])
  const [type, setType] = useState<string>("إجازة")
  const [otherText, setOtherText] = useState<string>("")
  const types = ["إجازة", "سفر", "أمور شخصية", "أخرى"]

  const handleConfirm = () => {
    onConfirm?.({
      start: range[0].startDate!,
      end: range[0].endDate!,
    }, type, type === "أخرى" ? otherText : undefined)
  }

  return (
    <div className="w-72 bg-gray-900 text-white rounded-lg shadow-lg p-3 rtl">
      {/* Calendar */}
      <DateRange
        ranges={range}
        onChange={(item) => setRange([item.selection])}
        minDate={startOfToday()}
        direction="horizontal"
        showMonthAndYearPickers={true}
        rangeColors={["#2563EB"]}
        className="text-xs w-full"
      />

      {/* Select List */}
      <div className="mt-2 flex flex-col gap-2">
        <select
          className="bg-gray-800 text-white p-1 rounded text-sm"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          {types.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        {/* Show input if 'Other' */}
        {type === "أخرى" && (
          <textarea
            maxLength={50}
            placeholder="اكتب هنا..."
            className="bg-gray-800 text-white p-1 rounded text-sm resize-none h-16"
            value={otherText}
            onChange={(e) => setOtherText(e.target.value)}
          />
        )}
      </div>

      {/* Buttons */}
      <div className="mt-3 flex justify-between gap-2">
        <button
          className="flex-1 bg-gray-700 hover:bg-gray-600 p-1 rounded text-sm"
          onClick={() => {
            setRange([{ startDate: new Date(), endDate: new Date(), key: "selection" }])
            setType("إجازة")
            setOtherText("")
          }}
        >
          إلغاء
        </button>
        <button
          className="flex-1 bg-blue-600 hover:bg-blue-500 p-1 rounded text-sm"
          onClick={handleConfirm}
        >
          تأكيد
        </button>
      </div>
    </div>
  )
}
"use client"

import React from "react"

interface Props {
  selectedDays: Date[]
  setSelectedDays: (days: Date[]) => void
  onClose: () => void
}

export default function MiniCalendar({ selectedDays, setSelectedDays, onClose }: Props) {
  return (
    <div className="absolute z-50 p-4 bg-white border rounded shadow-lg">
      <p className="font-bold mb-2">اختر أيام الإجازة</p>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: 30 }).map((_, idx) => {
          const day = idx + 1
          const isSelected = selectedDays.some((d) => d.getDate() === day)
          return (
            <button
              key={day}
              className={`p-1 rounded ${
                isSelected ? "bg-primary text-white" : "bg-gray-100"
              }`}
              onClick={() =>
                setSelectedDays(
                  isSelected
                    ? selectedDays.filter((d) => d.getDate() !== day)
                    : [...selectedDays, new Date(2026, 1, day)]
                )
              }
            >
              {day}
            </button>
          )
        })}
      </div>
      <button
        className="mt-2 px-4 py-1 bg-blue-500 text-white rounded"
        onClick={onClose}
      >
        تم
      </button>
    </div>
  )
}
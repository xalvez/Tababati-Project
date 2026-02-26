"use client"

import React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Appointment } from "./AppointmentSlot"

interface Props {
  holidayDays: Date[]
  appointments: Appointment[]
  onConfirm: () => void
  onCancel: () => void
}

export default function HolidayDialog({ holidayDays, appointments, onConfirm, onCancel }: Props) {
  const affected = appointments.filter((app) =>
    holidayDays.some((d) => d.getDate() === new Date().getDate())
  )

  return (
    <Card className="space-y-2 text-right" dir="rtl">
      <p className="font-bold">سيتم حذف المواعيد في أيام الإجازة المختارة:</p>
      {affected.map((app) => (
        <div key={app.id} className="flex justify-between border-b py-1">
          <span>{app.patientName}</span>
          <span>{app.time}</span>
        </div>
      ))}
      <div className="flex gap-2 mt-2">
        <Button onClick={onConfirm} variant="default">
          تأكيد
        </Button>
        <Button onClick={onCancel} variant="outline">
          إلغاء
        </Button>
      </div>
    </Card>
  )
}
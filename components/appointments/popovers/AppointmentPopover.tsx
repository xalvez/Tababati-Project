"use client"

import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Props {
  patientName: string
  patientMobile: string
  status: string
  onComplete: () => void
  onDidNotCome: () => void
  onDelete: () => void
  onFreezeTime: () => void
}

export default function AppointmentPopover({
  patientName,
  patientMobile,
  status,
  onComplete,
  onDidNotCome,
  onDelete,
  onFreezeTime,
}: Props) {
  return (
    <Popover>
      <PopoverTrigger>
        <div className="w-full h-full cursor-pointer" />
      </PopoverTrigger>

      <PopoverContent>
        <Card className="space-y-2 text-right" dir="rtl">
          <p className="font-bold">{patientName}</p>
          <p>
            رقم الجوال: <span className="font-medium">{patientMobile}</span>
          </p>
          <div className="flex flex-col gap-2">
            <Button onClick={onComplete} variant="default">
              مكتمل
            </Button>
            <Button onClick={onDidNotCome} variant="outline">
              لم يحضر
            </Button>
            <Button onClick={onDelete} variant="destructive">
              حذف الموعد
            </Button>
            <Button onClick={onFreezeTime} variant="outline">
              تجميد الوقت
            </Button>
          </div>
        </Card>
      </PopoverContent>
    </Popover>
  )
}
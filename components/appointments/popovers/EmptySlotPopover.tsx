"use client"

import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Props {
  time: string
  onAddAppointment: () => void
  onFreezeTime: () => void
}

export default function EmptySlotPopover({ time, onAddAppointment, onFreezeTime }: Props) {
  return (
    <Popover>
      <PopoverTrigger>
        <div className="w-full h-full cursor-pointer" />
      </PopoverTrigger>

      <PopoverContent>
        <Card className="space-y-2 text-right" dir="rtl">
          <p className="font-medium">{time}</p>
          <div className="flex flex-col gap-2">
            <Button onClick={onAddAppointment} variant="default">
              إضافة موعد
            </Button>
            <Button onClick={onFreezeTime} variant="outline">
              تجميد هذا الوقت
            </Button>
          </div>
        </Card>
      </PopoverContent>
    </Popover>
  )
}
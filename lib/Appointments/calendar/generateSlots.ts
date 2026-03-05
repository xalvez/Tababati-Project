import { CalendarSlot } from "./calendarTypes"

const weekDays = ["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"]

const START_HOUR = 8
const END_HOUR = 20
const SLOT_DURATION = 30

export const generateSlots = (): CalendarSlot[] => {
  const slots: CalendarSlot[] = []

  const totalMinutes = (END_HOUR - START_HOUR) * 60
  const numberOfSlots = totalMinutes / SLOT_DURATION

  weekDays.forEach(day => {
    for(let i = 0; i <= numberOfSlots; i++){
      const minutesFromStart = i * SLOT_DURATION
      const hour = START_HOUR + Math.floor(minutesFromStart / 60)
      const minute = minutesFromStart % 60
      const time = `${hour.toString().padStart(2,'0')}:${minute.toString().padStart(2,'0')}`

      slots.push({
        id: `${day}-${time}`,
        day,
        time,
        status: "empty"
      })
    }
  })

  return slots
}
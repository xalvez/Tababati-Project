import { generateTimeSlots } from "@/lib/Appointments/time"

export default function TimeColumn() {

  const times = generateTimeSlots()

  return (
    <div>
      {times.map((time) => (
        <div key={time} className="h-24 border flex items-center justify-center text-sm">
          {time}
        </div>
      ))}
    </div>
  )
}
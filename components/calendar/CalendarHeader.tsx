type Props = {
  weekDays: string[]
}

export default function CalendarHeader({ weekDays }: Props) {
  return (
    <div className="grid grid-cols-9 border-b bg-gray-50 text-center">

      <div className="w-20" />

      {weekDays.map((day) => (
        <div
          key={day}
          className="text-center py-3 font-semibold border-l"
        >
          {day}
        </div>
      ))}

      <div className="w-20" />

    </div>
  )
}
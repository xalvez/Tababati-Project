type Props = {
  timeSlots: string[]
}

export default function TimeColumn({ timeSlots }: Props) {
  return (
    <div className="w-20 border-r border-l bg-gray-50">
      {timeSlots.map((time) => (
        <div
          key={time}
          className="h-16 flex items-start justify-center text-xs text-gray-600 border-b pt-1"
        >
          {time}
        </div>
      ))}
    </div>
  )
}
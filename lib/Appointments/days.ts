export function getWeekDays(baseDate: Date) {

  const date = new Date(baseDate)

  const day = date.getDay()

  const diff = date.getDate() - day + (day === 6 ? 0 : -day + 6)

  const saturday = new Date(date.setDate(diff))

  return Array.from({ length: 7 }).map((_, i) => {
    const current = new Date(saturday)
    current.setDate(saturday.getDate() + i)

    return {
      name: current.toLocaleDateString("ar-EG", { weekday: "long" }),
      date: current.toLocaleDateString("en-GB"),
    }
  })
}

export function getWeekRange(baseDate: Date) {

  const date = new Date(baseDate)
  const day = date.getDay()

  const diff = date.getDate() - day + (day === 6 ? 0 : -day + 6)
  const saturday = new Date(date.setDate(diff))

  const end = new Date(saturday)
  end.setDate(saturday.getDate() + 6)

  const format = (d: Date) =>
    d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
    })

  return `من ${format(saturday)} إلى ${format(end)}`
}
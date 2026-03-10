import { PlaceSchedule } from "./types"

export function timeToMinutes(time: string): number {

  const [h, m] = time.split(":").map(Number)

  return h * 60 + m
}

export function detectScheduleConflict(
  places: PlaceSchedule[],
  currentPlaceId: string,
  dayKey: string,
  start: string,
  end: string
) {

  const newStart = timeToMinutes(start)
  const newEnd = timeToMinutes(end)

  for (const place of places) {

    if (place.place.id === currentPlaceId) continue

    const day = place.schedule[dayKey as keyof typeof place.schedule]

    for (const p of day.periods) {

      const s = timeToMinutes(p.start)
      const e = timeToMinutes(p.end)

      const overlap =
        (newStart >= s && newStart < e) ||
        (newEnd > s && newEnd <= e) ||
        (newStart <= s && newEnd >= e)

      if (overlap) {
        return `Conflict with ${place.place.name}`
      }
    }
  }

  return null
}
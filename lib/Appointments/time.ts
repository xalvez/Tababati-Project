export function generateTimeSlots() {
  const start = 8 * 60
  return Array.from({ length: 20 }, (_, i) => {
    const minutes = start + i * 30
    const hour = Math.floor(minutes / 60)
    const min = minutes % 60

    return `${hour.toString().padStart(2, "0")}:${min === 0 ? "00" : "30"}`
  })
}

export function indexToTime(index: number) {
  const start = 8 * 60
  const minutes = start + index * 30
  const hour = Math.floor(minutes / 60)
  const min = minutes % 60

  return `${hour.toString().padStart(2, "0")}:${min === 0 ? "00" : "30"}`
}
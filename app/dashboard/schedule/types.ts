export type PlaceType = "hospital" | "clinic" | "center"

export type Period = {
  id: string
  start: string
  end: string
}

export type DaySchedule = {
  active: boolean
  periods: Period[]
}

export type WeekSchedule = {
  sunday: DaySchedule
  monday: DaySchedule
  tuesday: DaySchedule
  wednesday: DaySchedule
  thursday: DaySchedule
  friday: DaySchedule
  saturday: DaySchedule
}

export type Place = {
  id: string
  name: string
  type: PlaceType
}

export type PlaceSchedule = {
  place: Place
  schedule: WeekSchedule
}
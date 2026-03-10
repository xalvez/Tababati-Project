"use client";

import { Period, PlaceSchedule } from "./types";

type Props = {
  period: Period
  dayKey: string
  place: PlaceSchedule
  places: PlaceSchedule[]
  setPlaces: (p: PlaceSchedule[]) => void
}

export default function PeriodRow({
  period,
  dayKey,
  place,
  places,
  setPlaces
}: Props) {

  const updateTime = (field: "start" | "end", value: string) => {

    const updated = { ...place };

    const periods =
      updated.schedule[dayKey as keyof typeof updated.schedule].periods;

    const index = periods.findIndex(p => p.id === period.id);

    periods[index] = {
      ...period,
      [field]: value
    };

    setPlaces(
      places.map(p =>
        p.place.id === place.place.id ? updated : p
      )
    );
  };

  const deletePeriod = () => {

    const updated = { ...place };

    const periods =
      updated.schedule[dayKey as keyof typeof updated.schedule].periods;

    updated.schedule[
      dayKey as keyof typeof updated.schedule
    ].periods = periods.filter(p => p.id !== period.id);

    setPlaces(
      places.map(p =>
        p.place.id === place.place.id ? updated : p
      )
    );
  };

  return (

    <div className="flex items-center gap-3">

      <input
        type="time"
        value={period.start}
        onChange={(e)=>updateTime("start", e.target.value)}
        className="border rounded-md px-3 py-2 w-full"
      />

      <input
        type="time"
        value={period.end}
        onChange={(e)=>updateTime("end", e.target.value)}
        className="border rounded-md px-3 py-2 w-full"
      />

      <button
        onClick={deletePeriod}
        className="text-red-500 text-sm"
      >
        حذف
      </button>

    </div>
  );
}
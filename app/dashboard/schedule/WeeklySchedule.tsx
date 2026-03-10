import { PlaceSchedule } from "./types";
import DayCard from "./DayCard";

type Props = {
  place: PlaceSchedule;
  places: PlaceSchedule[];
  setPlaces: (p: PlaceSchedule[]) => void;
};

export default function WeeklySchedule({ place, places, setPlaces }: Props) {
  const days = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {days.map((day) => (
        <DayCard
          key={day}
          dayKey={day}
          place={place}
          places={places}
          setPlaces={setPlaces}
        />
      ))}
    </div>
  );
}

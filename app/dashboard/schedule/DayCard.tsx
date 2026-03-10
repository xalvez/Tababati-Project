"use client";

import { Switch } from "./components/ui/switch";
import { motion, AnimatePresence } from "framer-motion";
import { v4 as uuid } from "uuid";

import { PlaceSchedule } from "./types";
import PeriodRow from "./PeriodRow";

type Props = {
  dayKey: string;
  place: PlaceSchedule;
  places: PlaceSchedule[];
  setPlaces: (p: PlaceSchedule[]) => void;
};

export default function DayCard({ dayKey, place, places, setPlaces }: Props) {
  const day = place.schedule[dayKey as keyof typeof place.schedule];

  const toggleDay = () => {
    const updated = { ...place };

    updated.schedule[dayKey as keyof typeof updated.schedule].active =
      !day.active;

    setPlaces(places.map((p) => (p.place.id === place.place.id ? updated : p)));
  };

  const addPeriod = () => {
    const updated = { ...place };

    updated.schedule[dayKey as keyof typeof updated.schedule].periods.push({
      id: uuid(),
      start: "",
      end: "",
    });

    setPlaces(places.map((p) => (p.place.id === place.place.id ? updated : p)));
  };

  return (
    <div className="bg-white rounded-xl shadow p-4">
      {/* Header */}

      <div className="flex justify-between items-center">
        <h3 className="font-semibold capitalize">{dayKey}</h3>
        <Switch
          checked={day.active}
          dir="ltr"
          onCheckedChange={toggleDay}
          className="
    /* Force a large border radius to ensure a pill shape */
    h-6 w-11 !rounded-[999px] 
    transition-all duration-300
    
    /* Remove any default border or ring that causes the gray line */
    border-none !ring-0 !outline-none
    
    /* Unchecked: Clean light background */
    data-[state=unchecked]:bg-gray-100
    
    /* Checked: Your custom white-to-cyan gradient */
    data-[state=checked]:bg-gradient-to-r
    data-[state=checked]:from-white/100
    data-[state=checked]:to-cyan-500
    
    /* Target the inner knob (thumb) to ensure it is also a perfect circle */
    [&_span]:!rounded-full 
    [&_span]:bg-white
    
  "
        />
      </div>

      {/* Animated periods */}

      <AnimatePresence>
        {day.active && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden mt-4 space-y-3"
          >
            {day.periods.map((period, index) => (
              <div key={period.id}>
                <div className="text-sm text-gray-500 mb-1">
                  الفترة ({index + 1})
                </div>

                <PeriodRow
                  period={period}
                  dayKey={dayKey}
                  place={place}
                  places={places}
                  setPlaces={setPlaces}
                />
              </div>
            ))}

            <button
              onClick={addPeriod}
              className="w-full border border-dashed rounded-md py-2 text-gray-500 hover:bg-gray-50"
            >
              + إضافة فترة أخرى
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

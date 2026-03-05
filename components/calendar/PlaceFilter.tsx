"use client";

import { Button } from "@/components/ui/button";
import { PlaceType } from "@/lib/Appointments/calendar/calendarTypes";

type Props = {
  activePlaces: PlaceType[] | "All";
  onChange: (place: PlaceType[] | "All") => void;
};

export default function PlaceFilter({
  activePlaces,
  onChange,
}: Props) {
  const places: { label: string; value: PlaceType }[] = [
    { label: "مستشفى", value: "hospital" },
    { label: "عيادة", value: "clinic" },
    { label: "مركز", value: "center" },
  ];

  const handleClick = (place: PlaceType | "All") => {
    if (place === "All") {
      onChange("All");
    } else {
      if (activePlaces === "All") {
        onChange([place]);
      } else {
        if (activePlaces.includes(place)) {
          const newPlaces = activePlaces.filter((p) => p !== place);
          onChange(newPlaces.length ? newPlaces : "All");
        } else {
          onChange([...activePlaces, place]);
        }
      }
    }
  };

  return (
    <div className="flex gap-2 flex-wrap">
      {/* ALL */}
      <Button
        size="sm"
        onClick={() => handleClick("All")}
        className={`border ${
          activePlaces === "All"
            ? "bg-black text-white"
            : "bg-gray-100 text-black"
        }`}
      >
        الكل
      </Button>

      {places.map((place) => {
        const isActive =
          activePlaces !== "All" &&
          activePlaces.includes(place.value);

        return (
          <Button
            key={place.value}
            size="sm"
            onClick={() => handleClick(place.value)}
            className={`border ${
              isActive
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-black"
            }`}
          >
            {place.label}
          </Button>
        );
      })}
    </div>
  );
}
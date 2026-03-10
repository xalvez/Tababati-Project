"use client";

import { useState } from "react";

import Header from "./Header";
import PlacesManager from "./PlacesManager";
import WeeklySchedule from "./WeeklySchedule";

import ConsoltationPrice from "./consoltationPrice";
import AvailableDates from "./AvailableDates";
import QuickActionsCard from "./helpnotes";

import { PlaceSchedule } from "./types";

export default function DoctorSchedulePage() {
  const [places, setPlaces] = useState<PlaceSchedule[]>([]);
  const [activePlace, setActivePlace] = useState<string | null>(null);

  const activePlaceData = places.find((p) => p.place.id === activePlace);

  const handleSave = () => {
    if (!places.length) {
      alert("Please add at least one place");
      return;
    }

    console.log("Doctor Schedule:", places);
  };

  return (
    <div className="space-y-6 p-6 mt-10">
      <Header onSave={handleSave} />

      {/* Container: Changed to flex-row-reverse for RTL support to put aside on the right */}
      <div className="flex flex-col md:flex-row-reverse gap-3 mt-6 w-full">
        {/* RIGHT SIDE: Aside Cards */}
        <aside className="w-full md:w-[40%] shrink-0 space-y-4">
          {" "}
          <ConsoltationPrice />
          <AvailableDates />
          <QuickActionsCard />
        </aside>

        {/* LEFT SIDE: Main Content */}
        <div className="w-full md:w-[60%] flex flex-col gap-2">
          {" "}
          <PlacesManager
            places={places}
            setPlaces={setPlaces}
            activePlace={activePlace}
            setActivePlace={setActivePlace}
          />
          {activePlaceData ? (
            <WeeklySchedule
              place={activePlaceData}
              places={places}
              setPlaces={setPlaces}
            />
          ) : (
            <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500">
              Please add a place and select it to manage the schedule.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { v4 as uuid } from "uuid";
import { PlaceSchedule } from "./types";

type Props = {
  places: PlaceSchedule[]
  setPlaces: (p: PlaceSchedule[]) => void
  activePlace: string | null
  setActivePlace: (id: string) => void
}

export default function PlacesManager({
  places,
  setPlaces,
  activePlace,
  setActivePlace
}: Props) {

  const [name, setName] = useState("");

  const addPlace = () => {

    const newPlace: PlaceSchedule = {

      place: {
        id: uuid(),
        name,
        type: "clinic"
      },

      schedule: {
        sunday:{active:false,periods:[]},
        monday:{active:false,periods:[]},
        tuesday:{active:false,periods:[]},
        wednesday:{active:false,periods:[]},
        thursday:{active:false,periods:[]},
        friday:{active:false,periods:[]},
        saturday:{active:false,periods:[]}
      }
    };

    setPlaces([...places, newPlace]);
    setName("");
  };

  return (

    <div className="bg-white rounded-lg shadow p-4 space-y-4">

      <div className="flex gap-2">

        <input
          value={name}
          onChange={(e)=>setName(e.target.value)}
          placeholder="إضافة موقع"
          className="border rounded-md px-3 py-2"
        />

        <button
          onClick={addPlace}
          className="border border-cyan-500 text-cyan-600 px-4 rounded-md"
        >
          إضافة
        </button>

      </div>

      <div className="flex gap-2 flex-wrap">

        {places.map(p => (

          <button
            key={p.place.id}
            onClick={()=>setActivePlace(p.place.id)}
            className={`px-4 py-2 rounded-md border
            ${activePlace===p.place.id
              ? "bg-cyan-600 text-white"
              : "bg-white text-gray-700"
            }`}
          >

            {p.place.name}

          </button>

        ))}

      </div>

    </div>
  );
}
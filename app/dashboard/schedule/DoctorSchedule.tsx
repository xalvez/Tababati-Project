"use client"

import { useState } from "react"
import PlacesManager from "./PlacesManager"
import WeeklySchedule from "./WeeklySchedule"
import { PlaceSchedule } from "./types"

export default function DoctorSchedule() {

  const [places, setPlaces] = useState<PlaceSchedule[]>([])
  const [activePlace, setActivePlace] = useState<string | null>(null)

  const currentPlace = places.find(p => p.place.id === activePlace)

  return (

    <div className="space-y-6">

      <PlacesManager
        places={places}
        setPlaces={setPlaces}
        activePlace={activePlace}
        setActivePlace={setActivePlace}
      />

      {currentPlace && (

        <WeeklySchedule
          place={currentPlace}
          places={places}
          setPlaces={setPlaces}
        />

      )}

    </div>
  )
}
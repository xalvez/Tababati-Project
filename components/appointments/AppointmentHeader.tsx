import DayNavigator from "./DayNavigator"
import PlaceFilter from "./PlaceFilter"

export default function AppointmentHeader({
  dispatch,
  currentDate,
  placeFilter,
}: any) {

  return (
    <div className="flex flex-wrap justify-between gap-4">

      <PlaceFilter placeFilter={placeFilter} dispatch={dispatch} />

      <DayNavigator dispatch={dispatch} currentDate={currentDate} />

    </div>
  )
}
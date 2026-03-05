"use client";

import DayColumn from "./DayColumn";
import {
  CalendarSlot,
  SlotStatus,
} from "@/lib/Appointments/calendar/calendarTypes";
import { PlaceType } from "@/lib/Appointments/calendar/calendarTypes";

type DayType = {
  name: string;
  dayNumber: number;
  fullDate: Date;
};

type Props = {
  activePlaces: PlaceType[] | "All";
  weekDays: DayType[];
  timeSlots: string[];
  slots: CalendarSlot[];
  activeStatuses: SlotStatus[] | "All";
  activeDayIndex: number;
  onAddAppointment: (
    id: string,
    patientName: string,
    phone: string,
    place: PlaceType,
  ) => void;
  onFreeze: (id: string) => void;
  onStatusChange: (id: string, status: SlotStatus) => void;
};

export default function WeekGrid({
  weekDays,
  timeSlots,
  slots,
  activeStatuses,
  activeDayIndex,
  activePlaces,
  onAddAppointment,
  onFreeze,
  onStatusChange,
}: Props) {
  return (
    <div className="flex flex-1 ">
      {weekDays.map((day, index) => {
        // Determine if this day is active (selected)
        const isActive = index === activeDayIndex;

        return (
          <div
            key={day.name}
            className={`
    flex-1 transition-all duration-300
    ${
      isActive
        ? "bg-white border-2 border-[#1A998E] file:shadow-lg "
        : "bg-gray-100 "
    }
  `}
          >
            <DayColumn
              day={day}
              timeSlots={timeSlots}
              slots={slots}
              activeStatuses={activeStatuses}
              activePlaces={activePlaces}
              onAddAppointment={onAddAppointment}
              onFreeze={onFreeze}
              onStatusChange={onStatusChange}
            />
          </div>
        );
      })}
    </div>
  );
}

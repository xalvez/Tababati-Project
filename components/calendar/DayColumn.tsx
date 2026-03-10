"use client";

import {
  CalendarSlot,
  SlotStatus,
  PlaceType,
} from "@/lib/Appointments/calendar/calendarTypes";
import AppointmentSlot from "./AppointmentSlot";

type DayType = {
  name: string;
  dayNumber: number;
  fullDate: Date;
};

type Props = {
  day: DayType;
  timeSlots: string[];
  slots: CalendarSlot[];
  activeStatuses: SlotStatus[] | "All";
  activePlaces: PlaceType[] | "All";

  onAddAppointment: (
    id: string,
    patientName: string,
    phone: string,
    place: PlaceType,
  ) => void;

  onFreeze: (id: string) => void;

  onStatusChange: (id: string, status: SlotStatus) => void;
};

export default function DayColumn({
  day,
  timeSlots,
  slots,
  activeStatuses,
  activePlaces,
  onAddAppointment,
  onFreeze,
  onStatusChange,
}: Props) {
  /* -----------------------------
     FILTER LOGIC (IMPORTANT)
  ------------------------------*/

  const filteredSlots = slots.filter((slot) => {
    // Match same date
    const sameDay =
      new Date(slot.day).toDateString() === day.fullDate.toDateString();

    // Status filter
    const statusMatch =
      activeStatuses === "All" || activeStatuses.includes(slot.status);

    // Place filter
    const placeMatch =
      activePlaces === "All" ||
      (slot.place && activePlaces.includes(slot.place));

    return sameDay && statusMatch && placeMatch;
  });

  /* -----------------------------
     TODAY HIGHLIGHT
  ------------------------------*/

  const today = new Date();

  const isToday =
    today.getDate() === day.fullDate.getDate() &&
    today.getMonth() === day.fullDate.getMonth() &&
    today.getFullYear() === day.fullDate.getFullYear();

  /* -----------------------------
     RENDER
  ------------------------------*/

  return (
    <div
      className={`flex-1 flex flex-col transition-colors duration-300 ${
        isToday ? "bg-[var(--active-column-calendar)]" : ""
      }`}
    >
      {timeSlots.map((time) => {
        // use filteredSlots here (NOT slots)
        const slot = filteredSlots.find((s) => s.time === time);

        // Empty cell
        // Updated code in DayColumn.tsx
        if (!slot) {
          const emptySlot: CalendarSlot = {
            id: `${day.name}-${time}`,
            day: day.name,
            time: time,
            status: "empty",
          };

          return (
            <AppointmentSlot
              key={emptySlot.id}
              slot={emptySlot}
              onAddAppointment={onAddAppointment}
              onFreeze={onFreeze}
              // CHANGE THIS:
              onStatusChange={onStatusChange}
            />
          );
        }

        // Appointment cell
        return (
          <AppointmentSlot
            key={slot.id}
            slot={slot}
            onAddAppointment={onAddAppointment}
            onFreeze={onFreeze}
            onStatusChange={onStatusChange}
          />
        );
      })}
    </div>
  );
}

"use client";

import {
  CalendarSlot,
  PlaceType,
} from "@/lib/Appointments/calendar/calendarTypes";

import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import SlotMenu from "./SlotMenu";
import AppointmentDetails from "./AppointmentDetails";

import { statusColors } from "@/lib/Appointments/calendar/statusColors";

import { useState } from "react";

type Props = {
  slot: CalendarSlot;
  onAddAppointment: (
    id: string,
    name: string,
    phone: string,
    place: PlaceType,
  ) => void;
  onFreeze: (id: string) => void;
  onStatusChange: (id: string, status: any) => void;
};

export default function AppointmentSlot({
  slot,
  onAddAppointment,
  onFreeze,
  onStatusChange,
}: Props) {
  const [openDetails, setOpenDetails] = useState(false);

  const isEmpty = slot.status === "empty";

  const bg = statusColors[slot.status] || "#f3f4f6";

  return (
    <>
      {isEmpty ? (
        <Popover>
          <PopoverTrigger asChild>
            <div className="h-20 border-b cursor-pointer hover:bg-blue-50 transition group flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-60 text-sm">
                + Add
              </span>
            </div>
          </PopoverTrigger>

          <PopoverContent className="w-48">
            <SlotMenu
              slot={slot}
              onAddAppointment={onAddAppointment}
              onFreeze={onFreeze}
            />
          </PopoverContent>
        </Popover>
      ) : (
        <div
          onClick={() => setOpenDetails(true)}
          className="h-20 border-b px-3 py-2 cursor-pointer transition-all duration-200 hover:shadow-sm hover:scale-[1.01]"
          style={{
            background: `${bg}25`,
            borderLeft: `5px solid ${bg}`,
            borderRadius: "5px 0 0px 5px",  
            borderColor: bg,  
          }}
        >
          <div className="flex flex-col h-full justify-between">
            {/* time */}
            <div className="text-xs font-semibold text-gray-700">
              {slot.time}
            </div>

            {/* patient info */}
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-medium text-gray-900 truncate">
                {slot.patientName}
              </span>

              <span className="text-xs text-gray-600">{slot.place}</span>
            </div>
          </div>
        </div>
      )}

      {/* DETAILS DIALOG */}

      <Dialog open={openDetails} onOpenChange={setOpenDetails}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Appointment Details</DialogTitle>
          </DialogHeader>

          <AppointmentDetails slot={slot} onStatusChange={onStatusChange} />
        </DialogContent>
      </Dialog>
    </>
  );
}

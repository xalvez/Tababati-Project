"use client";

import { useState } from "react";
import { Lock, Unlock } from "lucide-react";
import { CalendarSlot, PlaceType } from "@/lib/Appointments/calendar/calendarTypes";
import { statusColors } from "@/lib/Appointments/calendar/statusColors";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import SlotMenu from "./SlotMenu";
import AppointmentDetails from "./AppointmentDetails";

type Props = {
  slot: CalendarSlot;
  onAddAppointment: (id: string, name: string, phone: string, place: PlaceType) => void;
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

  const isFrozen = slot.status === "freeze";
  const isEmpty = slot.status === "empty";
  const bg = statusColors[slot.status] || "#f3f4f6";

  // 1. Render Frozen State
  if (isFrozen) {
    return (
      <div
        className="h-20 border-b flex items-center justify-center transition-all duration-300"
        style={{
          background: `repeating-linear-gradient(90deg, #f8fafc, #f8fafc 12px, #f1f5f9 12px, #f1f5f9 13px)`,
        }}
      >
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full bg-white shadow-sm border border-slate-200 hover:bg-slate-50">
              <Lock className="w-4 h-4 text-slate-400" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-48 p-2 rounded-xl shadow-xl border-slate-200" side="right">
            <Button
              onClick={() => onStatusChange(slot.id, "empty")}
              variant="outline"
              size="sm"
              className="w-full gap-2 text-indigo-600 border-indigo-100 hover:bg-indigo-50 rounded-lg"
            >
              <Unlock className="w-3.5 h-3.5" /> Unfreeze Slot
            </Button>
          </PopoverContent>
        </Popover>
      </div>
    );
  }

  // 2. Render Empty or Booked State
  return (
    <>
      {isEmpty ? (
        <Popover>
          <PopoverTrigger asChild>
            <div className="h-20 border-b cursor-pointer hover:bg-blue-50/50 transition-colors group flex items-center justify-center relative">
              <span className="opacity-0 group-hover:opacity-40 text-xs font-medium transition-opacity">+ ADD</span>
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-56 p-2 rounded-2xl shadow-2xl border-none">
            <SlotMenu
              slot={slot}
              onAddAppointment={onAddAppointment}
              onFreeze={onFreeze}
              onUnfreeze={() => onStatusChange(slot.id, "empty")}
            />
          </PopoverContent>
        </Popover>
      ) : (
        <div
          onClick={() => setOpenDetails(true)}
          className="h-20 border-b px-3 py-2 cursor-pointer transition-all duration-200 hover:shadow-md bg-white"
          style={{ borderLeft: `4px solid ${bg}` }}
        >
          <div className="flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{slot.time}</span>
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: bg }} />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold text-slate-900 truncate">{slot.patientName}</span>
              <span className="text-[11px] font-medium text-slate-500 uppercase">{slot.place}</span>
            </div>
          </div>
        </div>
      )}

      {/* DETAILS DIALOG */}
      <Dialog open={openDetails} onOpenChange={setOpenDetails}>
        <DialogContent className="sm:max-w-lg rounded-2xl border-none shadow-2xl p-0 overflow-hidden">
          <div className="h-1.5 w-full" style={{ backgroundColor: bg }} />
          <div className="p-6">
            <DialogHeader className="mb-4">
              <DialogTitle className="text-xl font-bold">Appointment Overview</DialogTitle>
            </DialogHeader>
            <AppointmentDetails slot={slot} onStatusChange={onStatusChange} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
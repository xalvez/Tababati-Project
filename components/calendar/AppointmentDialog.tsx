"use client";

import { useState } from "react";
import { CalendarSlot, PlaceType } from "@/lib/Appointments/calendar/calendarTypes";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";

type Props = {
  open: boolean;
  setOpen: (v: boolean) => void;
  slot: CalendarSlot;
  onAddAppointment: (id: string, name: string, place: PlaceType) => void;
};

export default function AppointmentDialog({
  open,
  setOpen,
  slot,
  onAddAppointment,
}: Props) {
  const [name, setName] = useState("");
  const [place, setPlace] = useState<PlaceType | "">("");

  const handleAdd = () => {
    if (!name || !place) return;
    onAddAppointment(slot.id, name, place);
    setName("");
    setPlace("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md w-full mx-auto mt-20 rounded-2xl shadow-xl bg-white p-6 flex flex-col gap-4">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-gray-800 text-center">
            Add Appointment
          </DialogTitle>
        </DialogHeader>

        {/* SLOT INFO */}
        <div className="flex justify-between text-gray-500 text-sm mb-2">
          <span>Date: {slot.day}</span>
          <span>Time: {slot.time}</span>
        </div>

        {/* PATIENT NAME */}
        <Input
          placeholder="Patient name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-lg border-gray-300 focus:ring-1 focus:ring-blue-400"
        />

        {/* PLACE SELECT */}
        <Select onValueChange={(v) => setPlace(v as PlaceType)}>
          <SelectTrigger className="rounded-lg border-gray-300 focus:ring-1 focus:ring-blue-400">
            <SelectValue placeholder="Select place" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="clinic">Clinic</SelectItem>
            <SelectItem value="hospital">Hospital</SelectItem>
            <SelectItem value="center">Center</SelectItem>
          </SelectContent>
        </Select>

        {/* BUTTON */}
        <Button
          onClick={handleAdd}
          className="mt-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg"
        >
          Add Appointment
        </Button>
      </DialogContent>
    </Dialog>
  );
}
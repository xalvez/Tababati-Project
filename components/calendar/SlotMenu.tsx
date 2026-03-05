"use client";

import { useState } from "react";
import { CalendarSlot, PlaceType } from "@/lib/Appointments/calendar/calendarTypes";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

type Props = {
  slot: CalendarSlot;
  onAddAppointment: (
    id: string,
    name: string,
    phone: string,
    place: PlaceType
  ) => void;
  onFreeze: (id: string) => void;
};

export default function SlotMenu({ slot, onAddAppointment, onFreeze }: Props) {
  const [openDialog, setOpenDialog] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [place, setPlace] = useState<PlaceType | "">("");

  const handleAdd = () => {
    if (!name || !phone || !place) return;

    onAddAppointment(slot.id, name, phone, place);

    setName("");
    setPhone("");
    setPlace("");
    setOpenDialog(false);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Action Buttons */}
      <Button
        size="sm"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
        onClick={() => setOpenDialog(true)}
      >
        + Add Appointment
      </Button>

      <Button
        size="sm"
        className="w-full border border-gray-300 hover:bg-gray-100 text-black rounded-lg"
        onClick={() => onFreeze(slot.id)}
      >
        ❄ Freeze Slot
      </Button>

      {/* Centered Add Appointment Dialog */}
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="sm:max-w-md w-full mx-auto mt-0 top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 fixed rounded-2xl shadow-xl bg-white p-6 flex flex-col gap-4">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-800 text-center">
              Add Appointment
            </DialogTitle>
            <DialogDescription className="text-gray-500 text-sm text-center mt-1">
              Fill in patient information for this time slot.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            {/* Day & Time */}
            <div className="flex justify-between text-sm text-gray-600">
              <div>📅 {slot.day}</div>
              <div>⏰ {slot.time}</div>
            </div>

            {/* Patient Name */}
            <Input
              placeholder="Patient Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-lg border-gray-300 focus:ring-1 focus:ring-blue-400"
            />

            {/* Patient Phone */}
            <Input
              placeholder="Patient Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="rounded-lg border-gray-300 focus:ring-1 focus:ring-blue-400"
            />

            {/* Place Select */}
            <Select value={place} onValueChange={(value) => setPlace(value as PlaceType)}>
              <SelectTrigger className="rounded-lg border-gray-300 focus:ring-1 focus:ring-blue-400">
                <SelectValue placeholder="Select Place" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="clinic">Clinic</SelectItem>
                <SelectItem value="hospital">Hospital</SelectItem>
                <SelectItem value="center">Center</SelectItem>
              </SelectContent>
            </Select>

            {/* Save Button */}
            <Button
              className="w-full bg-green-600 hover:bg-green-700 text-white mt-2 rounded-lg"
              disabled={!name || !phone || !place}
              onClick={handleAdd}
            >
              Save Appointment
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
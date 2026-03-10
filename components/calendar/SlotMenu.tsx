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
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Plus, Snowflake } from "lucide-react";

type Props = {
  slot: CalendarSlot;
  onAddAppointment: (id: string, name: string, phone: string, place: PlaceType) => void;
  onFreeze: (id: string) => void;
  closePopover: () => void; 
};

export default function SlotMenu({ slot, onAddAppointment, onFreeze, closePopover }: Props) {
  const [openDialog, setOpenDialog] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [place, setPlace] = useState<PlaceType | "">("");

  const handleAddAppointment = () => {
    setOpenDialog(true);
    closePopover(); // Closes the menu popover so the dialog can take center stage
  };

  const handleFreeze = () => {
    onFreeze(slot.id);
    closePopover();
  };

  return (
    <div className="flex flex-col gap-2 p-2">
      {/* Trigger for the Dialog Popup */}
      <Button
        onClick={handleAddAppointment}
        className="w-full gap-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm"
      >
        <Plus className="w-4 h-4" /> Add Appointment
      </Button>

      <Button
        variant="outline"
        onClick={handleFreeze}
        className="w-full gap-2 border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl"
      >
        <Snowflake className="w-4 h-4 text-slate-400" /> Freeze Slot
      </Button>

      {/* The Dialog Popup */}
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="sm:max-w-md border-none shadow-2xl rounded-2xl p-0 overflow-hidden">
          <div className="h-1.5 bg-indigo-600 w-full" />
          <div className="p-6">
            <DialogHeader className="mb-4">
              <DialogTitle className="text-xl font-bold">New Appointment</DialogTitle>
              <DialogDescription>Assign a patient to this time slot.</DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <Input
                placeholder="Patient Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-xl"
              />
              <Input
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="rounded-xl"
              />
            </div>

            <DialogFooter className="mt-6">
              <Button
                className="w-full py-6 bg-indigo-600 rounded-xl"
                onClick={() => {
                  onAddAppointment(slot.id, name, phone, place as PlaceType);
                  setOpenDialog(false); // Closes the dialog after confirmation
                }}
              >
                Confirm
              </Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
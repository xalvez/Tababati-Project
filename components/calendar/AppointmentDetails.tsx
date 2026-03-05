"use client";

import { CalendarSlot, SlotStatus } from "@/lib/Appointments/calendar/calendarTypes";
import { Button } from "@/components/ui/button";
import { statusColors } from "@/lib/Appointments/calendar/statusColors";

type Props = {
  slot: CalendarSlot;
  onStatusChange: (id: string, status: SlotStatus) => void;
};

export default function AppointmentDetails({ slot, onStatusChange }: Props) {
  const copyPhone = () => {
    if (!slot.patientPhone) return;
    navigator.clipboard.writeText(slot.patientPhone);
  };

  const statuses: SlotStatus[] = ["completed", "didNotCome", "freeze", "deleted"];

  return (
    <div className="max-w-md mx-auto bg-white border border-gray-100 shadow-lg rounded-2xl p-6 flex flex-col gap-4">
      {/* Header */}
      <h2 className="text-2xl font-semibold text-gray-900 text-center">
        Appointment Details
      </h2>

      {/* Date & Time */}
      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          📅 <span className="font-medium">Day:</span> {slot.day || "-"}
        </div>
        <div className="flex items-center gap-1">
          ⏰ <span className="font-medium">Time:</span> {slot.time || "-"}
        </div>
      </div>

      {/* Patient Info */}
      <div className="space-y-2 text-gray-700 text-sm">
        <div className="flex items-center gap-1">
          👤 <span className="font-medium">Patient:</span> {slot.patientName || "No Name"}
        </div>
        <div className="flex items-center gap-2">
          📞 <span className="font-medium">Phone:</span> {slot.patientPhone || "-"}
          {slot.patientPhone && (
            <Button
              size="sm"
              className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg px-2 py-1 text-xs"
              onClick={copyPhone}
            >
              Copy
            </Button>
          )}
        </div>
        <div className="flex items-center gap-1">
          🏥 <span className="font-medium">Place:</span> {slot.place || "-"}
        </div>
      </div>

      {/* Status Buttons */}
      <div className="flex flex-wrap gap-2 mt-3">
        {statuses.map((s) => (
          <Button
            key={s}
            size="sm"
            className="rounded-lg shadow-sm px-3 py-1 text-sm font-medium"
            style={{
              background: statusColors[s],
              color: s === "freeze" ? "#000" : "#fff",
            }}
            onClick={() => onStatusChange(slot.id, s)}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </Button>
        ))}
      </div>
    </div>
  );
}
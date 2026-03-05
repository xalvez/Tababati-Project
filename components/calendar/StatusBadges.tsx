"use client";

import { useState } from "react"; // Import useState for local hover tracking
import { SlotStatus } from "@/lib/Appointments/calendar/calendarTypes";
import { statusColors } from "@/lib/Appointments/calendar/statusColors";
import { Button } from "@/components/ui/button";

type Props = {
  activeStatuses: SlotStatus[] | "All";
  onChange: (status: SlotStatus | "All" | SlotStatus[]) => void;
};

export default function StatusBadges({ activeStatuses, onChange }: Props) {
  // Track which specific button is being hovered to apply the "faded" background
  const [hoveredId, setHoveredId] = useState<SlotStatus | null>(null);

  const badges: { label: string; status: SlotStatus }[] = [
    { label: "مكتمل", status: "completed" },
    { label: "محجوز", status: "reserved" },
    { label: "مجمّد", status: "freeze" },
    { label: "لم يحضر", status: "didNotCome" },
    { label: "ملغى", status: "deleted" },
  ];

  const handleClick = (status: SlotStatus | "All") => {
    if (status === "All") {
      onChange("All");
    } else {
      if (activeStatuses === "All") {
        onChange([status]);
      } else {
        if (activeStatuses.includes(status)) {
          const newStatuses = activeStatuses.filter((s) => s !== status);
          onChange(newStatuses.length ? newStatuses : "All");
        } else {
          onChange([...activeStatuses, status]);
        }
      }
    }
  };

  return (
    <div className="flex gap-2 mb-4 flex-wrap">
      {/* ALL BUTTON */}
      <Button
        size="sm"
        onClick={() => handleClick("All")}
        className={`border transition-all duration-200 ${
          activeStatuses === "All"
            ? "bg-black text-white border-black"
            : "bg-white text-black border-gray-200 hover:bg-gray-100"
        }`}
      >
        الكل
      </Button>

      {/* STATUS BADGES */}
      {badges.map((badge) => {
        const isActive =
          activeStatuses !== "All" && activeStatuses.includes(badge.status);
        const isHovered = hoveredId === badge.status;
        const statusColor = statusColors[badge.status];

        // Logic for Dynamic Styles
        const getBackground = () => {
          if (isActive) return statusColor; // Full color when active
          if (isHovered) return `${statusColor}15`; // Faded version (15% opacity) on hover
          return "#ffffff"; // Default white
        };

        const getTextColor = () => {
          if (isActive) {
            return badge.status === "freeze" ? "#000" : "#fff";
          }
          return "#374151"; // Dark gray for text when button is white
        };

        return (
          <Button
            key={badge.status}
            size="sm"
            onMouseEnter={() => setHoveredId(badge.status)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => handleClick(badge.status)}
            style={{
              backgroundColor: getBackground(),
              color: getTextColor(),
              borderColor: isActive ? statusColor : "#e5e7eb",
            }}
            className="border transition-all duration-200 rounded-full flex items-center gap-2 px-3 shadow-sm"
          >
            <span
              className="w-2.5 h-2.5 rounded-full border border-black/5"
              style={{
                backgroundColor: statusColor,
                // Hide or change circle color when button itself is that color
                display: isActive ? "none" : "block",
              }}
            />
            {badge.label}
            {/* The Status Circle */}
          </Button>
        );
      })}
    </div>
  );
}

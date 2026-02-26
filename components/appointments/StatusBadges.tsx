"use client"

import { cn } from "@/lib/utils"

type Props = {
  activeStatus: string
  setActiveStatus: (value: string) => void
}

const statuses = [
  { key: "all", label: "الكل", color: "bg-gray-500" },
  { key: "completed", label: "مكتمل", color: "bg-[#1A998E]" },
  { key: "didNotCome", label: "لم يحضر", color: "bg-red-500" },
  { key: "reserved", label: "محجوز", color: "bg-blue-500" },
  { key: "freeze", label: "تجميد", color: "bg-yellow-500" },
  { key: "deleted", label: "محذوف", color: "bg-zinc-700" },
]

export default function StatusBadges({
  activeStatus,
  setActiveStatus,
}: Props) {
  return (
    <div className="flex justify-end gap-2 flex-wrap mb-3">

      {statuses.map((status) => (
        <button
          key={status.key}
          onClick={() => setActiveStatus(status.key)}
          className={cn(
            "px-3 py-1 rounded-full text-white text-sm transition",
            status.color,
            activeStatus === status.key
              ? "ring-2 ring-offset-2 ring-black scale-105"
              : "opacity-70"
          )}
        >
          {status.label}
        </button>
      ))}

    </div>
  )
}
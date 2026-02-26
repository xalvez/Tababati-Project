"use client"

import * as React from "react"

interface PopoverProps {
  children: React.ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function Popover({ children }: PopoverProps) {
  return <div className="relative">{children}</div>
}

export function PopoverTrigger({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>
}

export function PopoverContent({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute z-50 mt-2 p-4 bg-white border rounded shadow-lg">
      {children}
    </div>
  )
}
// components/ui/card.tsx
"use client"

import React from "react"

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={`border rounded-lg p-4 bg-white shadow-sm ${className || ""}`}
      {...props}   // <-- this allows dir, id, etc.
    >
      {children}
    </div>
  )
}
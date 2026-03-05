"use client"

import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import { cn } from "@/lib/utils" // optional: utility for className merging

/* -------------------------------------------------------------------------------------------------
  Popover Root
------------------------------------------------------------------------------------------------- */
const Popover = PopoverPrimitive.Root

/* -------------------------------------------------------------------------------------------------
  Popover Trigger
------------------------------------------------------------------------------------------------- */
const PopoverTrigger = PopoverPrimitive.Trigger

/* -------------------------------------------------------------------------------------------------
  Popover Content
------------------------------------------------------------------------------------------------- */
const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content> & { className?: string }
>(({ className, align = "start", sideOffset = 4, ...props }, ref) => {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-50 w-64 rounded-md border bg-white p-4 shadow-lg animate-in fade-in-80",
          className
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  )
})
PopoverContent.displayName = PopoverPrimitive.Content.displayName

export { Popover, PopoverTrigger, PopoverContent }
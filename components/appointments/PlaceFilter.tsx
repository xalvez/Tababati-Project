"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function PlaceFilter({ placeFilter, dispatch }: any) {
  return (
    <ToggleGroup
      type="single"
      value={placeFilter}
      onValueChange={(value) =>
        value && dispatch({ type: "SET_PLACE", payload: value })
      }
      className="justify-start"
    >
      <ToggleGroupItem value="الكل">الكل</ToggleGroupItem>
      <ToggleGroupItem value="مستشفى">مستشفى</ToggleGroupItem>
      <ToggleGroupItem value="عيادة">عيادة</ToggleGroupItem>
      <ToggleGroupItem value="مركز">مركز</ToggleGroupItem>
    </ToggleGroup>
  )
}
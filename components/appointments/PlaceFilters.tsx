"use client";

import { Button } from "@/components/ui/button";

const الاماكن = ["الكل", "مستشفى", "عيادة", "مركز"];

export default function فلترة_الاماكن() {
  return (
    <div className="flex gap-2">
      {الاماكن.map((مكان) => (
        <Button key={مكان} variant="outline">{مكان}</Button>
      ))}
    </div>
  );
}
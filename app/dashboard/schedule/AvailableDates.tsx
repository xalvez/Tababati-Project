"use client";

import { fakeAppointments } from "@/data/fakedatatest";
import { statusColors } from "@/lib/Appointments/calendar/statusColors";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./components/ui/accordion";
import { motion } from "framer-motion";

const daysOfWeek = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];

export default function AvailableDates() {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
      <h2 className="text-lg font-bold text-gray-800 mb-6 px-2">جدول المواعيد</h2>
      
      <Accordion type="multiple" defaultValue={daysOfWeek} className="space-y-4">
        {daysOfWeek.map((day) => (
          <AccordionItem key={day} value={day} className="border rounded-xl overflow-hidden bg-white">
            <AccordionTrigger className="px-4 py-3 hover:bg-gray-50 hover:no-underline font-bold text-gray-700">
              {day}
            </AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-wrap gap-2 p-4 bg-gray-50/50">
                {fakeAppointments
                  .filter((s) => s.day === day)
                  .map((slot) => (
                    <motion.div
                      key={slot.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center justify-center px-4 py-1.5 rounded-full border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all cursor-pointer min-w-[70px]"
                      style={{ 
                        borderLeft: `4px solid ${statusColors[slot.status] || "#E2E8F0"}`,
                      }}
                    >
                      <span className="text-xs font-bold text-gray-700">{slot.time}</span>
                    </motion.div>
                  ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
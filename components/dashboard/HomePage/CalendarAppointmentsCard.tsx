"use client";
import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ChevronLeft, MapPin, Calendar as CalIcon } from "lucide-react";

// --- Fake Data for Appointments ---
const APPOINTMENTS_DATA = [
  { id: 1, name: "وليد محسن", place: "العيادة", time: "10:00 AM", date: "2024-01-14", img: "https://i.pravatar.cc/150?u=1" },
  { id: 2, name: "سارة أحمد", place: "مشفى المجتهد", time: "11:30 AM", date: "2024-01-14", img: "https://i.pravatar.cc/150?u=2" },
  { id: 3, name: "محمد علي", place: "العيادة", time: "01:00 PM", date: "2024-01-14", img: "https://i.pravatar.cc/150?u=3" },
  { id: 4, name: "ليلى محمود", place: "مركز ميرور", time: "03:00 PM", date: "2024-01-14", img: "https://i.pravatar.cc/150?u=4" },
  { id: 5, name: "ياسين قاسم", place: "العيادة", time: "04:30 PM", date: "2024-01-14", img: "https://i.pravatar.cc/150?u=5" },
  { id: 6, name: "أمجد جمعة", place: "العيادة", time: "10:30 AM", date: "2024-01-15", img: "https://i.pravatar.cc/150?u=6" },
];

export const CalendarAppointmentsCard = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 0, 1));
  const [selectedDate, setSelectedDate] = useState<string | null>("2024-01-14");

  // --- Calendar Logic ---
  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  
  // Adjusting first day to align with Saturday start (Arabic week)
  const getFirstDayOfMonth = () => {
    const day = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
    return (day + 1) % 7; // Adjusting Sunday (0) to be index 1, Saturday (6) to be index 0
  };

  const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));

  const formatDateString = (day: number) => {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${month}-${d}`;
  };

  const filteredAppointments = useMemo(() => {
    return APPOINTMENTS_DATA.filter(app => app.date === selectedDate);
  }, [selectedDate]);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }}
      /* h-full: fills the grid height defined in page.tsx 
         min-h: scales to match ChartAreaInteractive responsive heights 
      */
      className="bg-white rounded-[10px] flex flex-col overflow-hidden w-full mx-auto shadow-small h-full min-h-[150px] lg:min-h-[200px] 2xl:min-h-[250px]"
      dir="rtl" 
    >
      {/* --- TOP SECTION: User Appointments --- */}
      <div className="bg-white p-3 border-b border-blue-100 ">
        <h3 className="text-[12px] font-black text-[#14818E] mb-2 px-1">مواعيد اليوم</h3>
        <div className="h-[120px] lg:h-[150px] 2xl:h-[250px] overflow-y-auto pr-1 space-y-2 custom-scrollbar">
          {filteredAppointments.length > 0 ? (
            filteredAppointments.map((app) => (
              <div key={app.id} className="flex items-center justify-between p-2 rounded-xl bg-slate-50/80 hover:bg-[#b7f5ef]/30 transition-all group">
                <div className="flex items-center gap-2">
                  <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white shadow-sm shrink-0">
                    <img src={app.img} alt={app.name} className="object-cover w-full h-full" />
                  </div>
                  <div className="text-right overflow-hidden">
                    <p className="text-[15px] font-black text-slate-800 group-hover:text-[#14818E] truncate">{app.name}</p>
                    <div className="flex items-center gap-1 text-[12px] text-slate-400 font-bold">
                      <MapPin size={8} className="text-[#14818E]" /> {app.place}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button className="text-[9px] font-black bg-[#5CB7AF] text-white px-2 py-1 rounded-md hover:bg-[#5CB7AF]/80">مكتمل</button>
                  <button className="text-[9px] font-black bg-[var(--destructive-foreground)] text-white px-2 py-1 rounded-md hover:bg-red-500/80">غير مكتمل</button>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-300 gap-1">
              <CalIcon size={20} className="opacity-20" />
              <p className="font-bold text-[10px]">لا توجد مواعيد</p>
            </div>
          )}
        </div>
      </div>

      {/* --- BOTTOM SECTION: Arabic Calendar (Saturday to Friday) --- */}
      <div className="p-3 bg-white">
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-baseline gap-1">
            <span className="text-[20px] font-black text-[#14818E]">
              {currentDate.toLocaleString("ar-EG", { month: "long" })}
            </span>
            <span className="text-[15px] font-bold text-black">
              {currentDate.getFullYear()}
            </span>
          </div>
          <div className="flex gap-1">
            <button onClick={handleNextMonth} className="p-1 hover:bg-[#14818E] hover:text-white rounded-md text-[#14818E] transition-all">
              <ChevronRight size={20} />
            </button>
            <button onClick={handlePrevMonth} className="p-1 hover:bg-[#14818E] hover:text-white rounded-md text-[#14818E] transition-all">
              <ChevronLeft size={20} />
            </button>
          </div>
        </div>

        {/* Days Grid Header: Saturday to Friday */}
        <div className="grid grid-cols-7 gap-1 text-center mb-1">
          {["سبت", "احد", "اثنين", "ثلاثاء", "اربعاء", "خميس", "جمعة"].map(day => (
            <span key={day} className="text-[10px] font-black text-slate-400">{day}</span>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 42 }).map((_, i) => {
            const dayNumber = i - getFirstDayOfMonth() + 1;
            const isCurrentMonth = dayNumber > 0 && dayNumber <= daysInMonth(currentDate.getFullYear(), currentDate.getMonth());
            const dateStr = isCurrentMonth ? formatDateString(dayNumber) : null;
            const isSelected = selectedDate === dateStr;

            return (
              <button
                key={i}
                disabled={!isCurrentMonth}
                onClick={() => isCurrentMonth && setSelectedDate(dateStr)}
                className={`
                  aspect-square flex items-center justify-center text-[13px] font-black rounded-md transition-all
                  ${!isCurrentMonth ? "opacity-0 pointer-events-none" : "hover:bg-[#b7f5ef] hover:text-[#14818E]"}
                  ${isSelected ? "bg-[#14818E] text-white shadow-sm" : "text-slate-600"}
                `}
              >
                {isCurrentMonth ? dayNumber : ""}
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
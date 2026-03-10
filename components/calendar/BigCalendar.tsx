"use client";

import { useState, useEffect } from "react";
import WeekGrid from "./WeekGrid";
import {
  CalendarSlot,
  PlaceType,
  SlotStatus,
} from "@/lib/Appointments/calendar/calendarTypes";
import { fakeAppointments } from "@/data/fakeAppointments";
import StatusBadges from "./StatusBadges";
import PlaceFilter from "./PlaceFilter";
import { CalendarDays } from "lucide-react";

import CalendarRangeSelector from "@/components/calendar/CalendarRangeSelector";

import DialogDemo from "@/components/calendar/DialogCloseButton";

export default function BigCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [activePlaces, setActivePlaces] = useState<PlaceType[] | "All">("All");
  const today = new Date();

  useEffect(() => {
    // setActiveDayIndex(0);
  }, [currentDate]);

  const START_HOUR = 8;
  const END_HOUR = 15;
  const SLOT_DURATION = 30;

  const generateTimeSlots = () => {
    const times: string[] = [];
    const totalMinutes = (END_HOUR - START_HOUR) * 60;
    const numberOfSlots = totalMinutes / SLOT_DURATION;
    for (let i = 0; i <= numberOfSlots; i++) {
      const minutesFromStart = i * SLOT_DURATION;
      const hour = START_HOUR + Math.floor(minutesFromStart / 60);
      const minute = minutesFromStart % 60;
      times.push(
        `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`,
      );
    }
    return times;
  };

  const timeSlots = generateTimeSlots();

  const [slots, setSlots] = useState<CalendarSlot[]>(fakeAppointments);

  const [activeStatuses, setActiveStatuses] = useState<SlotStatus[] | "All">(
    "All",
  );

  // const onStatusChange = (id: string, status: SlotStatus) => {
  //   setSlots((prev) =>
  //     prev.map((slot) => (slot.id === id ? { ...slot, status } : slot)),
  //   );
  // };

  const onAddAppointment = (
    id: string,
    patientName: string,
    phone: string,
    place: PlaceType,
  ) => {
    setSlots((prev) =>
      prev.map((slot) =>
        slot.id === id
          ? {
              ...slot,
              status: "reserved",
              patientName,
              patientPhone: phone,
              place,
            }
          : slot,
      ),
    );
  };

  const onStatusChange = (id: string, status: SlotStatus) => {
    setSlots((prev) =>
      prev.map((slot) => (slot.id === id ? { ...slot, status } : slot)),
    );
  };

 
// Ensure this function is correctly passed down to children
const onFreeze = (id: string) => {
  setSlots((prev) =>
    prev.map((slot) =>
      slot.id === id ? { ...slot, status: "freeze" } : slot,
    ),
  );
};

  const handleBadgeChange = (status: SlotStatus | SlotStatus[] | "All") => {
    if (status === "All") {
      setActiveStatuses("All");
    } else if (Array.isArray(status)) {
      setActiveStatuses(status);
    } else {
      setActiveStatuses([status]); // single select fallback
    }
  };

  const goToNextWeek = () => {
    const next = new Date(currentDate);
    next.setDate(currentDate.getDate() + 7);
    setCurrentDate(next);
  };

  const goToPreviousWeek = () => {
    const prev = new Date(currentDate);
    prev.setDate(currentDate.getDate() - 7);
    setCurrentDate(prev);
  };

  const months = Array.from({ length: 12 }, (_, i) => {
    const date = new Date(currentDate.getFullYear(), i, 1);

    return {
      value: i,
      label: date.toLocaleDateString("ar-EG", {
        month: "long",
        year: "numeric",
      }),
    };
  });

  const handleMonthChange = (monthIndex: number) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(monthIndex);
    newDate.setDate(1);
    setCurrentDate(newDate);
  };

  const getCurrentWeek = () => {
    const today = new Date();

    // Make Saturday the first day
    const dayOfWeek = today.getDay();
    const diffToSaturday = (dayOfWeek + 1) % 7;

    const saturday = new Date(today);
    saturday.setDate(today.getDate() - diffToSaturday);

    const arabicDays = [
      "السبت",
      "الأحد",
      "الاثنين",
      "الثلاثاء",
      "الأربعاء",
      "الخميس",
      "الجمعة",
    ];

    return arabicDays.map((dayName, index) => {
      const date = new Date(saturday);
      date.setDate(saturday.getDate() + index);

      return {
        name: dayName,
        dayNumber: date.getDate(),
        fullDate: date,
      };
    });
  };

  const getMonthLabel = () => {
    if (!weekDays || weekDays.length === 0) return "";

    const firstDate = weekDays[0].fullDate;
    const lastDate = weekDays[weekDays.length - 1].fullDate;

    const firstMonth = firstDate.toLocaleDateString("ar-EG", {
      month: "long",
    });

    const lastMonth = lastDate.toLocaleDateString("ar-EG", {
      month: "long",
    });

    const year = lastDate.getFullYear();

    // If same month
    if (firstMonth === lastMonth) {
      return `${firstMonth} ${year}`;
    }

    // If week spans two months
    return `${firstMonth} – ${lastMonth} ${year}`;
  };

  const getWeekFromDate = (baseDate: Date) => {
    const dayOfWeek = baseDate.getDay();
    const diffToSaturday = (dayOfWeek + 1) % 7;

    const saturday = new Date(baseDate);
    saturday.setDate(baseDate.getDate() - diffToSaturday);

    const arabicDays = [
      "السبت",
      "الأحد",
      "الاثنين",
      "الثلاثاء",
      "الأربعاء",
      "الخميس",
      "الجمعة",
    ];

    return arabicDays.map((dayName, index) => {
      const date = new Date(saturday);
      date.setDate(saturday.getDate() + index);

      return {
        name: dayName,
        dayNumber: date.getDate(),
        fullDate: date,
      };
    });
  };

  const weekDays = getWeekFromDate(currentDate);

  // year switcher logic (bonus)
  const currentYear = new Date().getFullYear();

  const years = Array.from({ length: 20 }, (_, i) => currentYear - 2 + i);

  const handleYearChange = (year: number) => {
    const newDate = new Date(currentDate);
    newDate.setFullYear(year);
    newDate.setDate(1);
    setCurrentDate(newDate);
  };

  // Compute default active day (today)
  const defaultIndex = weekDays.findIndex(
    (day) =>
      day.fullDate.getDate() === today.getDate() &&
      day.fullDate.getMonth() === today.getMonth() &&
      day.fullDate.getFullYear() === today.getFullYear(),
  );

  // Set activeDayIndex state
  const [activeDayIndex, setActiveDayIndex] = useState(
    defaultIndex !== -1 ? defaultIndex : 0,
  );

  //debug
  console.log(activeDayIndex);

  function MyPage() {
    const handleConfirm = (range: any, type: string, otherText?: string) => {
      console.log("Range:", range);
      console.log("Type:", type);
      if (otherText) console.log("Other:", otherText);
    };

    return (
      <div className="flex items-center gap-2" dir="ltr">
        <CalendarRangeSelector onConfirm={handleConfirm} />
        <p>إضافة إجازة</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-white rounded-xl shadow-md flex flex-col mt-10">


      {/* holyday/filter hospital/clinic/center */}
      <div className="m-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Side: Filter */}
        <div>
          <PlaceFilter activePlaces={activePlaces} onChange={setActivePlaces} />
        </div>

        {/* Right Side: Add Vacation */}
        <div className="flex items-center gap-2">
          <MyPage />
        </div>
      </div>

      {/* day/month/year ( Switcher ) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-4 ">
        {/* Left Side: Status Badges */}
        <div className="flex-shrink-0">
          <StatusBadges
            activeStatuses={activeStatuses}
            onChange={handleBadgeChange}
          />
        </div>

        {/* Right Side: Navigation Group */}
        <div className="flex items-center gap-4 p-1.5">
          {/* Previous Week Button */}
          <button
            onClick={goToPreviousWeek}
            className="p-2.5 rounded-xl hover:bg-white hover:shadow-sm text-gray-400 hover:text-blue-600 transition-all active:scale-90"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Selectors Group */}
          <div className="flex items-center gap-1">
            {/* Month Selector */}
            <div className="relative group">
              <select
                value={currentDate.getMonth()}
                onChange={(e) => handleMonthChange(Number(e.target.value))}
                className="appearance-none bg-white pl-4 pr-10 py-1.5 rounded-xl border border-gray-200 text-lg font-bold text-gray-800 cursor-pointer focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none min-w-[140px]"
              >
                {months.map((month) => (
                  <option key={month.value} value={month.value}>
                    {month.label.split(" ")[0]}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-blue-500 transition-colors">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>

            {/* Year Selector */}
            <div className="relative group">
              <select
                value={currentDate.getFullYear()}
                onChange={(e) => handleYearChange(Number(e.target.value))}
                className="appearance-none bg-white pl-2 pr-10 py-1.5 rounded-xl border border-gray-200 text-lg font-bold text-gray-800 cursor-pointer focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
              >
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-blue-500 transition-colors">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>

            {/* Day Switcher: FULL NAME VERSION */}
            <div className="flex items-center bg-white rounded-xl p-1 shadow-sm border border-gray-100">
              <button
                disabled={activeDayIndex === 0}
                onClick={() =>
                  setActiveDayIndex((prev) => Math.max(prev - 1, 0))
                }
                className="p-2 rounded-lg hover:bg-gray-50 disabled:opacity-20 transition-all "
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              <div className="w-16 text-center select-none">
                <div className="text-[10px] uppercase tracking-[0.12em] font-black text-blue-600/70 leading-tight">
                  {weekDays[activeDayIndex].name}
                </div>
                <div className="text-sm font-bold text-gray-900 tabular-nums">
                  {weekDays[activeDayIndex].dayNumber}
                </div>
              </div>

              <button
                disabled={activeDayIndex === 6}
                onClick={() =>
                  setActiveDayIndex((prev) => Math.min(prev + 1, 6))
                }
                className="p-2 rounded-lg hover:bg-gray-50 disabled:opacity-20 transition-all"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Next Week Button */}
          <button
            onClick={goToNextWeek}
            className="p-2.5 rounded-xl hover:bg-white hover:shadow-sm text-gray-400 hover:text-blue-600 transition-all active:scale-90"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Header Row */}
      <div className="grid grid-cols-[80px_repeat(7,1fr)_80px] border-b bg-gray-50 text-center font-semibold">
        <div />
        {weekDays.map((day) => {
          const today = new Date();

          const isToday =
            today.getDate() === day.fullDate.getDate() &&
            today.getMonth() === day.fullDate.getMonth() &&
            today.getFullYear() === day.fullDate.getFullYear();

          return (
            <div
              key={day.name}
              className={`py-3 border-l text-center transition-all duration-300 text-black ${
                isToday
                  ? "bg-[var(--calendar-header-color-active)] text-black font-bold"
                  : "bg-[var(--calendar-header-color-inactive)] text-black"
              }`}
            >
              <div>{day.name}</div>
              <div className="text-sm opacity-80">{day.dayNumber}</div>
            </div>
          );
        })}
        <div />
      </div>

      {/* Body */}
      <div className="flex flex-1">
        {/* Left Time Column */}
        <div className="flex flex-col w-20">
          {timeSlots.map((time) => (
            <div
              key={time}
              className="h-20 border-b flex items-center justify-end text-sm pl-7"
            >
              {time}
            </div>
          ))}
        </div>

        {/* Week Grid */}
        <WeekGrid
          activePlaces={activePlaces}
          weekDays={weekDays}
          activeDayIndex={activeDayIndex}
          timeSlots={timeSlots}
          slots={slots}
          activeStatuses={activeStatuses}
          onAddAppointment={onAddAppointment}
          onStatusChange={onStatusChange}
          onFreeze={onFreeze}
        />

        {/* Right Time Column */}
        <div className="flex flex-col w-20">
          {timeSlots.map((time) => (
            <div
              key={time}
              className="h-20 border-b flex items-center justify-start text-sm pr-7"
            >
              {time}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

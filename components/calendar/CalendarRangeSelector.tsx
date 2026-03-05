"use client";

import React, { useState, useRef } from "react";
import { CalendarDays } from "lucide-react";
import { DateRange, Range, RangeKeyDict } from "react-date-range";
import { addDays } from "date-fns";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

interface CalendarRangeSelectorProps {
  onConfirm?: (range: Range, type: string, otherText?: string) => void;
  onCancel?: () => void;
}

const CalendarRangeSelector: React.FC<CalendarRangeSelectorProps> = ({
  onConfirm,
  onCancel,
}) => {
  const [open, setOpen] = useState(false);
  const [range, setRange] = useState<Range>({
    startDate: new Date(),
    endDate: addDays(new Date(), 1),
    key: "selection",
  });
  const [holidayType, setHolidayType] = useState<string>("إجازة");
  const [otherText, setOtherText] = useState<string>("");

  const ref = useRef<HTMLDivElement>(null);

  const handleRangeChange = (ranges: RangeKeyDict) => {
    setRange(ranges.selection);
  };

  const handleConfirm = () => {
    if (onConfirm) onConfirm(range, holidayType, otherText);
    setOpen(false);
  };

  const handleCancel = () => {
    if (onCancel) onCancel();
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      {/* Clickable div */}
      <div
        onClick={() => setOpen(!open)}
        className="bg-white border border-gray-300 hover:border-blue-500 transition-all rounded-md p-2 cursor-pointer flex items-center justify-between text-gray-700 text-sm gap-16"
        dir="rtl"
      >
        <p>yyy/mm/dd</p>
        <CalendarDays className="text-gray-400 w-5 h-5" />
      </div>

      {/* Popover */}
      {open && (
        <div className="absolute top-full mt-2 z-50 w-max bg-white text-gray-800 rounded-md shadow-lg p-3 flex gap-4">
          {/* Calendar */}
          <DateRange
            ranges={[range]}
            onChange={handleRangeChange}
            minDate={new Date()}
            months={1}
            direction="horizontal"
            weekdayDisplayFormat="EE"
            calendarFocus="backwards"
            rangeColors={["#3b82f6"]}
            className="rounded-md overflow-hidden"
          />

          {/* Fields on the right side */}
          <div className="flex flex-col gap-3 min-w-[180px]">
            {/* Holiday Type */}
            <div dir="rtl">
              <label className="block mb-1 text-sm">نوع الإجازة</label>
              <select
                value={holidayType}
                onChange={(e) => setHolidayType(e.target.value)}
                className="w-full p-1.5 rounded border border-gray-300 text-gray-700 text-sm"
              >
                <option value="إجازة">إجازة</option>
                <option value="سفر">سفر</option>
                <option value="أمور شخصية">أمور شخصية</option>
                <option value="أخرى">أخرى</option>
              </select>
            </div>

            {/* Other Text */}
            {holidayType === "أخرى" && (
              <div dir="rtl">
                <label className="block mb-1 text-sm">اكتب السبب</label>
                <textarea
                  maxLength={50}
                  value={otherText}
                  onChange={(e) => setOtherText(e.target.value)}
                  className="w-full p-1.5 rounded border border-gray-300 text-gray-700 text-sm resize-none"
                  placeholder="اكتب هنا..."
                />
                <p className="text-xs text-gray-500">{otherText.length}/50</p>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-2" dir="rtl">
              <button
                onClick={handleCancel}
                className="flex-1 bg-gray-200 hover:bg-gray-300 p-2 rounded text-sm transition"
              >
                إلغاء
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 bg-blue-600 hover:bg-blue-500 text-white p-2 rounded text-sm transition"
              >
                تأكيد
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarRangeSelector;

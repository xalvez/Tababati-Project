"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Loader2 } from "lucide-react";

// Updated Interface to match your API data structure
interface Patient {
  patientId: string;
  name: string;
  locationName: string;
  status: string;
  bookingDate: string;
}

export const CalendarAppointmentsCard = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split("T")[0],
  );
  const [appointments, setAppointments] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    setToken(localStorage.getItem("accessToken"));
  }, []);

  useEffect(() => {
    if (!token) return;

    const fetchPatients = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          "http://192.168.1.129:3002/api/v1/dashboard/recent-patients",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Accept-Language": "ar",
              "Content-Type": "application/json",
            },
          },
        );

        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);

        const result = await response.json();

        // Log to verify structure in console
        console.log("API Response:", result);

        // Updated filter: Using toLowerCase() to ensure match
        const pending = (result.data || result).filter(
          (p: Patient) => p.status?.toLowerCase() === "pending",
        );
        setAppointments(pending);
      } catch (error) {
        console.error("Connection error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPatients();
  }, [token, selectedDate]);

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0,
  ).getDate();

  return (
    <div
      className="bg-white rounded-[10px] shadow-sm border border-slate-100 p-4 w-full h-full"
      dir="rtl"
    >
      <div className="mb-28">
        <h3 className="text-[14px] font-black text-[#14818E] mb-3">
          حالات الانتظار
        </h3>
        <div className="h-[150px] overflow-y-auto space-y-2">
          {isLoading ? (
            <div className="flex justify-center items-center h-full">
              <Loader2 className="animate-spin text-[#14818E]" />
            </div>
          ) : appointments.length > 0 ? (
            appointments.map((app) => (
              <div
                key={app.patientId}
                className="p-3 bg-slate-50 rounded-lg flex justify-between items-center"
              >
                <span className="font-bold text-[13px]">{app.name}</span>
                <span className="text-[11px] text-slate-400">
                  {app.locationName}
                </span>
              </div>
            ))
          ) : (
            <p className="text-[12px] text-slate-400 text-center">
              لا توجد حالات معلقة
            </p>
          )}
        </div>
      </div>

      <div className="border-t pt-4">
        {/* Calendar logic remains the same */}
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={() =>
              setCurrentDate(
                new Date(currentDate.setMonth(currentDate.getMonth() - 1)),
              )
            }
          >
            <ChevronRight size={16} />
          </button>
          <span className="font-black text-[14px]">
            {currentDate.toLocaleDateString("ar-EG", {
              month: "long",
              year: "numeric",
            })}
          </span>
          <button
            onClick={() =>
              setCurrentDate(
                new Date(currentDate.setMonth(currentDate.getMonth() + 1)),
              )
            }
          >
            <ChevronLeft size={16} />
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-slate-400">
          {["سبت", "احد", "اثنين", "ثلاثاء", "اربعاء", "خميس", "جمعة"].map(
            (d) => (
              <span key={d}>{d}</span>
            ),
          )}
        </div>
        <div className="grid grid-cols-7 gap-1 mt-2">
          {Array.from({ length: daysInMonth }).map((_, i) => (
            <button
              key={i}
              onClick={() =>
                setSelectedDate(
                  `${currentDate.getFullYear()}-${currentDate.getMonth() + 1}-${i + 1}`,
                )
              }
              className={`p-2 text-[12px] rounded ${selectedDate.endsWith(`-${i + 1}`) ? "bg-[#14818E] text-white" : "bg-slate-50"}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

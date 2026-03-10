"use client";
import React from "react";
import { motion } from "framer-motion";

export const LatestPaatientsTable = () => {
  const data = [
    {
      name: "أمير وعد",
      gender: "ذكر",
      time: "07:00 مساءً",
      date: "2024/05/20",
      place: "العيادة",
      image: "https://i.pravatar.cc/150?u=1",
    },
    {
      name: "سارة أحمد",
      gender: "أنثى",
      time: "08:30 مساءً",
      date: "2024/05/20",
      place: "مشفى المجتهد",
      image: "https://i.pravatar.cc/150?u=2",
    },
    {
      name: "قاسم جمعة",
      gender: "ذكر",
      time: "09:00 مساءً",
      date: "2024/05/21",
      place: "العيادة",
      image: "https://i.pravatar.cc/150?u=3",
    },
    {
      name: "لؤي جرجس",
      gender: "ذكر",
      time: "10:30 مساءً",
      date: "2024/05/21",
      place: "مركز أميرة",
      image: "https://i.pravatar.cc/150?u=4",
    },
  ];

  const gridLayout = "grid grid-cols-[2fr,1fr,1fr,1fr,1fr] gap-60 items-center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-8 space-y-2"
      dir="rtl"
    >
      <div className="flex justify-between items-center px-8 mb-4">
        <h3 className="font-black text-xl text-black">مواعيد المرضى</h3>
        <button className="text-[#14818E] font-bold text-sm hover:underline">
          عرض الكل
        </button>
      </div>

      {/* Header */}
      <div
        className={`hidden md:${gridLayout} px-8 py-3 bg-white rounded-[10px]`}
      >
        <span className="text-base font-extrabold text-black">
          اسم صاحب الموعد
        </span>
        <span className="text-base font-extrabold text-black text-center">
          الجنس
        </span>
        <span className="text-base font-extrabold text-black text-center">
          الوقت
        </span>
        <span className="text-base font-extrabold text-black text-center">
          التاريخ
        </span>
        <span className="text-base font-extrabold text-black text-center">
          المكان
        </span>
      </div>

      {/* Rows */}
      <div className="space-y-3">
        {data.map((row, i) => (
          <div
            key={i}
            className={`grid grid-cols-1 md:${gridLayout} bg-white px-8 py-4 rounded-[15px] border border-slate-100 hover:border-[#14818E]/30 transition-all`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-slate-200">
                <img
                  src={row.image}
                  alt={row.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-black font-semibold">{row.name}</span>
            </div>

            <div className="text-center text-slate-600 font-medium">
              {row.gender}
            </div>
            <div className="text-center font-bold text-slate-600">
              {row.time}
            </div>
            <div className="text-center text-slate-500">{row.date}</div>
            <div className="text-center text-slate-500">{row.place}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

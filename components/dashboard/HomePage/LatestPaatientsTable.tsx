"use client";
import React from "react";
import { motion } from "framer-motion";

export const LatestPaatientsTable = () => {
  const data = [
    { name: "أمير وعد", gender: "ذكر", time: "07:00 مساءً", date: "2024/05/20", place: "العيادة", image: "https://i.pravatar.cc/150?u=1"},
    { name: "سارة أحمد", gender: "أنثى", time: "08:30 مساءً", date: "2024/05/20", place: "مشفى المجتهد", image: "https://i.pravatar.cc/150?u=2"},
    { name: "قاسم جمعة", gender: "ذكر", time: "09:00 مساءً", date: "2024/05/21", place: "العيادة", image: "https://i.pravatar.cc/150?u=3"},
    { name: "لؤي جرجس", gender: "ذكر", time: "10:30 مساءً", date: "2024/05/21", place: "مركز أميرة", image: "https://i.pravatar.cc/150?u=4"},
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-8 space-y-4"
      dir="rtl"
    >
      {/* Section Title */}
      <div className="flex justify-between items-center px-4">
        <h3 className="font-black text-xl text-slate-800">مواعيد المرضى</h3>
        <button className="text-[#14818E] font-bold text-sm hover:underline">عرض الكل</button>
      </div>

      {/* Table Header - Updated grid to 5 columns */}
      <div className="hidden bg-slate-100 md:grid grid-cols-5 gap-4 px-8 py-5 rounded-[10px] shadow-sm">
        <span className="text-lg  text-black">اسم صاحب الموعد</span>
        <span className="text-lg  text-black">الجنس</span>
        <span className="text-lg  text-black">الوقت</span>
        <span className="text-lg  text-black">التاريخ</span>
        <span className="text-lg  text-black">المكان</span>
      </div>

      {/* Table Body (Rows) */}
      <div className="space-y-3">
        {data.map((row, i) => (
          <div 
            key={i} 
            className="bg-white px-8 py-5 rounded-[15px] grid grid-cols-1 md:grid-cols-5 gap-4 items-center border border-slate-100 hover:border-[#14818E]/30 transition-all shadow-midium group"
          >
            {/* Name with Image */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0">
                <img 
                  src={row.image} 
                  alt={row.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="md:hidden text-[10px] text-secondary-DEFAULT mb-1">الاسم</span>
                <span className=" text-slate-800 group-hover:text-[#14818E] transition-colors">
                  {row.name}
                </span>
              </div>
            </div>

            {/* Gender */}
            <div className="flex flex-col">
              <span className="md:hidden text-[10px] font-bold text-slate-400 mb-1">الجنس</span>
              <span className="text-slate-600 font-bold text-sm">{row.gender}</span>
            </div>

            {/* Time */}
            <div className="flex flex-col">
              <span className="md:hidden text-[10px] font-bold text-slate-400 mb-1">الوقت</span>
              <span className="text-slate-600 font-bold text-sm">{row.time}</span>
            </div>

            {/* Date */}
            <div className="flex flex-col">
              <span className="md:hidden text-[10px] font-bold text-slate-400 mb-1">التاريخ</span>
              <span className="text-slate-500 font-bold text-sm">{row.date}</span>
            </div>

            {/* Place */}
            <div className="flex flex-col">
              <span className="md:hidden text-[10px] font-bold text-slate-400 mb-1">المكان</span>
              <span className="text-slate-500 font-bold text-sm">{row.place}</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
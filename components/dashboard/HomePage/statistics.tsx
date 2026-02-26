"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image"; // Ensure you use Next.js Image for optimization

import AllappointmentsIcon from "@/assets/image/dashboard/Statistics/Allapp.png";
import CompletedAppointment from "@/assets/image/dashboard/Statistics/completed.png";
import Profit from "@/assets/image/dashboard/Statistics/profite.png";
import Rivew from "@/assets/image/dashboard/Statistics/Rivew.png";

export const StatsCards = () => {
  const stats = [
    {
      title: "اجمالي عدد المواعيد",
      subtitle: "التي حصلت عليها",
      value: "120",
      image: AllappointmentsIcon,
    },
    {
      title: "التقييمات",
      subtitle: "التي حصلت عليها",
      value: "45",
      image: Rivew,
    },
    {
      title: "المراجعات",
      subtitle: "التي حصلت عليها",
      value: "1,240",
      image: Profit,
    },
    {
      title: "المراجعات",
      subtitle: "التي حصلت عليها",
      value: "1,240",
      image: CompletedAppointment,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-6 mb-6">
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          className="bg-gradient-to-b from-[var(--gradient-primary)] to-[var(--gradient-secondary)] p-4 rounded-[10px] text-right flex flex-col justify-between h-full min-h-[110px] shadow-small"
          whileHover={{ scale: 1.01 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          {/* Header Section: Image + Title/Subtitle */}
          <div className="flex items-start justify-between gap-3">
            {/* Title and Subtitle container */}
            <div className="overflow-hidden flex-1">
              <p className="text-slate-800 text-xs md:text-sm font-black mb-0.5 truncate">
                {stat.title}
              </p>
              <p className="text-slate-400 text-[9px] md:text-[10px] font-bold">
                {stat.subtitle}
              </p>
            </div>

            {/* Image next to Title */}
            <div className="shrink-0">
              <Image 
                src={stat.image} 
                alt={stat.title} 
                width={32} 
                height={32} 
                className="object-contain w-8 h-8 md:w-9 md:h-9"
              />
            </div>
          </div>
          
          {/* Bottom Section: Value and Accent Line */}
          <div className="flex items-center justify-between mt-4">
            <h4 className="text-xl md:text-2xl font-black text-[#14818E]">
              {stat.value}
            </h4>
            <div className="h-6 md:h-7 w-[3px] md:w-[4px] bg-[#14818E] rounded-full opacity-80" />
          </div>
        </motion.div>
      ))}
    </div>
  );
};
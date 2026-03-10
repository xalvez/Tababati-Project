"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  LucideIcon,
  Users,
  DollarSign,
  Activity,
  ShoppingCart,
} from "lucide-react";

// --- StatsCard Component ---
interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  gradient: string;
  suffix?: string;
}

function StatsCard({
  title,
  value,
  icon: Icon,
  gradient,
  suffix = "",
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 relative overflow-hidden"
    >
      <div
        className={`absolute -top-6 -left-6 w-28 h-28 rounded-full opacity-10 ${gradient}`}
      />
      <div
        className={`absolute -bottom-8 -right-4 w-20 h-20 rounded-full opacity-5 ${gradient}`}
      />

      <div className="relative">
        <div className="flex items-start justify-between mb-2">
          <p className="text-sm text-gray-500 font-bold">{title}</p>
          <div
            className={`w-10 h-10 rounded-xl ${gradient} flex items-center justify-center shadow-lg`}
          >
            <Icon className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900">
            {typeof value === "number" ? value.toLocaleString() : value}
            {suffix && (
              <span className="text-sm font-medium text-gray-500 ml-1">
                {suffix}
              </span>
            )}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// --- Main DashboardStats Component ---
export default function DashboardStats() {
  const [statsData, setStatsData] = useState({
    totalAppointments: 0,
    completedAppointments: 0,
    incompleteAppointments: 0,
    estimatedRevenue: 0,
  });

  const [token] = useState(localStorage.getItem("token") || "");
  const [selectedDate] = useState("2026-02-15");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token || !selectedDate) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const response = await fetch(
          `http://192.168.1.132:3000/social/api/v1/dashboard/stats?selectedDate=${selectedDate}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        );
        const result = await response.json();
        if (result.success && result.data) {
          setStatsData(result.data);
        }
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token, selectedDate]);

  const statsList = [
    {
      title: "اجمالي المواعيد",
      value: statsData.totalAppointments,
      icon: DollarSign,
      gradient: "bg-blue-500",
    },
    {
      title: "المواعيد المكتمله",
      value: statsData.completedAppointments,
      icon: Users,
      gradient: "bg-purple-500",
    },
    {
      title: "المواعيد غير المكتملة",
      value: statsData.incompleteAppointments,
      icon: Activity,
      gradient: "bg-emerald-500",
    },
    {
      title: "الربح التقريبي",
      value: statsData.estimatedRevenue,
      icon: ShoppingCart,
      gradient: "bg-orange-500",
      suffix: "$",
    },
  ];

  if (loading)
    return <div className="text-center p-10">جاري تحميل البيانات...</div>;

  return (
    // Responsive grid: 2 columns on mobile, 4 on large screens
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {statsList.map((stat, index) => (
        <StatsCard key={index} {...stat} />
      ))}
    </div>
  );
}

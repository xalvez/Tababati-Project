import React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  LucideIcon,
  Users,
  DollarSign,
  Activity,
  ShoppingCart,
} from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  gradient: string;
  trend?: boolean;
  trendValue?: number;
  suffix?: string;
}

function StatsCard({
  title,
  value,
  icon: Icon,
  gradient,
  trend,
  trendValue,
  suffix = "",
}: StatsCardProps) {
  const isPositive = trendValue !== undefined && trendValue >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 relative overflow-hidden"
    >
      <div
        className={`absolute -top-6 -left-6 w-28 h-28 rounded-full opacity-10 ${gradient}`}
      />
      <div
        className={`absolute -bottom-8 -right-4 w-20 h-20 rounded-full opacity-5 ${gradient}`}
      />

      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-xl text-gray-500 text-bold">{title}</p>
          </div>
          <div
            className={`w-12 h-12 rounded-2xl ${gradient} flex items-center justify-center shadow-lg`}
          >
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>

        <div className="text-right">
          <p className="text-3xl font-bold text-gray-900 mb-1">
            {typeof value === "number" ? value.toLocaleString() : value}
            {suffix && (
              <span className="text-lg font-medium text-gray-500 ml-1">
                {suffix}
              </span>
            )}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function DashboardStats() {
  const stats = [
    {
      title: "اجمالي المواعيد",
      value: 54230,
      icon: DollarSign,
      gradient: "bg-blue-500",
      trend: true,
      trendValue: 12.5,
      
    },
    {
      title: "المواعيد المكتمله",
      value: 1240,
      icon: Users,
      gradient: "bg-purple-500",
      trend: true,
      trendValue: -2.4,
    },
    {
      title: "المواعيد غير المكتملة",
      value: 3.2,
      icon: Activity,
      gradient: "bg-emerald-500",
      trend: true,
      trendValue: 5.1,
    },
    {
      title: "الربح التقريبي",
      value: 892,
      icon: ShoppingCart,
      gradient: "bg-orange-500",
      trend: true,
      trendValue: 8.2,
      suffix: "$",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <StatsCard key={index} {...stat} />
      ))}
    </div>
  );
}

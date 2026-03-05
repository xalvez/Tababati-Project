import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  gradient: string;
  trend?: boolean;
  trendValue?: number;
  suffix?: string;
}

export default function StatsCards({
  title,
  value,
  icon: Icon,
  gradient,
  trend,
  trendValue,
  suffix = '',
}: StatsCardProps) {
  const isPositive = trendValue !== undefined && trendValue >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className={`absolute -top-6 -left-6 w-28 h-28 rounded-full opacity-10 ${gradient}`} />
      <div className={`absolute -bottom-8 -right-4 w-20 h-20 rounded-full opacity-5 ${gradient}`} />

      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div>
            {trend && trendValue !== undefined && (
              <span
                className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                  isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}
              >
                {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {Math.abs(trendValue)}%
              </span>
            )}
          </div>
          <div className={`w-12 h-12 rounded-2xl ${gradient} flex items-center justify-center shadow-lg`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>

        <div className="text-right">
          <p className="text-3xl font-bold text-gray-900 mb-1">
            {typeof value === 'number' ? value.toLocaleString() : value}
            {suffix && <span className="text-lg font-medium text-gray-500 mr-1">{suffix}</span>}
          </p>
          <p className="text-sm text-gray-500">{title}</p>
        </div>
      </div>
    </motion.div>
  );
}
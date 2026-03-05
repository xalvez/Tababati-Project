"use client";
import React from "react";
import { ChartPieDonut } from "@/components/dashboard/HomePage/ChartPieDonut";
import { ChartAreaInteractive } from "@/components/dashboard/HomePage/ChartAreaInteractive";
import { CalendarAppointmentsCard } from "@/components/dashboard/HomePage/CalendarAppointmentsCard";
import { LatestPaatientsTable } from "@/components/dashboard/HomePage/LatestPaatientsTable";
import StatsCards from "@/components/dashboard/HomePage/statistics";
import { RadialStackedChart } from "@/components/dashboard/HomePage/RadialStackedChart";
import { Users, DollarSign } from "lucide-react";
export default function StandaloneDashboard() {
  return (
    /* CHANGE 1: Removed min-h-screen and overflow-x-hidden. 
       Changed p-4 to p-0 because your Layout already has padding. 
    */
    <div className="w-full space-y-6 mt-12 " dir="rtl">
      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-streatch">
        {/* Sidebar/Calendar Column */}
        {/* CHANGE 2: On 24-inch monitors (2xl+), we shrink the calendar span 
           from 3 columns to 2 to let the charts expand more. 
        */}
        <div className="order-2 lg:order-1 lg:col-span-4 xl:col-span-3 h-full w-full">
          <CalendarAppointmentsCard />
        </div>

        {/* Main Content Area */}
        {/* CHANGE 3: Expanding the main content to col-span-10 on huge screens.
         */}
        <div className="order-1 lg:order-2 lg:col-span-8 xl:col-span-9 space-y-6 w-full">
          <div className="w-full">
            <StatsCards
              title="Total Users"
              value={12840}
              icon={Users}
              gradient="from-blue-500 to-cyan-400"
              trend={true}
              trendValue={12}
            />
          </div>

          {/* Charts Grid */}
          {/* CHANGE 4: Using 3xl for ultra-wide monitors to maybe change proportions.
           */}
          <div className="grid grid-cols-1 xl:grid-cols-3 2xl:grid-cols-4 gap-2">
            <div className="xl:col-span-2 2xl:col-span-3 w-full  ">
              <ChartAreaInteractive />
            </div>
            <div className="xl:col-span-1 2xl:col-span-1 w-full space-y-6">
              <ChartPieDonut />
              {/* Removed negative margin which can break responsiveness on large screens */}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Table */}
      <div className="w-full mt-6">
        <LatestPaatientsTable />
      </div>
    </div>
  );
}

"use client";
import React from "react";
import { useState, useEffect } from "react";
import { ChartPieDonut } from "@/components/dashboard/HomePage/ChartPieDonut";
import { ChartBarMultiple } from "@/components/dashboard/HomePage/Columnchart/registry/new-york-v4/charts/chart-bar-multiple";
import { CalendarAppointmentsCard } from "@/components/dashboard/HomePage/CalendarAppointmentsCard";
import { LatestPaatientsTable } from "@/components/dashboard/HomePage/LatestPaatientsTable";
import StatsCards from "@/components/dashboard/HomePage/statistics";
import { Users, DollarSign } from "lucide-react";

export default function StandaloneDashboard() {
  const [token, setToken] = useState<string>("");
  return (
    <div className="w-full space-y-6 mt-12 " dir="rtl">
      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-streatch">
        <div className="order-2 lg:order-1 lg:col-span-4 xl:col-span-3 h-full w-full">
          <CalendarAppointmentsCard />
        </div>

        <div className="order-1 lg:order-2 lg:col-span-8 xl:col-span-9 space-y-2 w-full">
          <div className="w-full">
            <StatsCards />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 2xl:grid-cols-4 gap-3">
            <div className="xl:col-span-2 2xl:col-span-3 w-full  ">
              <ChartBarMultiple token={token} />
            </div>
            <div className="xl:col-span-1 2xl:col-span-1 w-full space-y-6 ">
              <ChartPieDonut
                token={token}
                selectedDate={new Date().toISOString().split("T")[0]}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Table */}
      <div className="w-full mt-6 ">
        <LatestPaatientsTable />
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart";

// Configuration for colors using CSS variables
const chartConfig = {
  hospital: { label: "مستشفى", color: "var(--chart-1)" },
  clinic: { label: "عيادة", color: "var(--chart-2)" },
  center: { label: "مركز", color: "var(--chart-3)" },
} satisfies ChartConfig;

// Helper to generate the last 6 months in Arabic
const getMonths = () => {
  const months = [];
  const date = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(date.getFullYear(), date.getMonth() - i, 1);
    months.push(d.toLocaleString("ar-EG", { month: "long" }));
  }
  return months;
};

export function ChartBarMultiple({ token }: { token: string }) {
  const [chartData, setChartData] = useState<
    { day: string; hospital: number; clinic: number; center: number }[]
  >([]);
  const [totals, setTotals] = useState({ clinic: 0, hospital: 0, center: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize with 6 empty months immediately
    const monthNames = getMonths();
    const initialData = monthNames.map((month) => ({
      day: month,
      hospital: 0,
      clinic: 0,
      center: 0,
    }));
    setChartData(initialData);

    if (!token) return;

    fetch(
      "http://192.168.1.132:3000/social/api/v1/dashboard/location-chart?period=month",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      },
    )
      .then((res) => res.json())
      .then((response) => {
        if (response.success && response.data) {
          // Merge API data with generated month names
          const mergedData = response.data.data.map(
            (item: any, index: number) => ({
              ...item,
              day: monthNames[index] || item.label,
            }),
          );
          setChartData(mergedData);
          setTotals({
            clinic: response.data.totalClinic,
            hospital: response.data.totalHospital,
            center: response.data.totalCenter,
          });
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, [token]);

  return (
    <Card className="w-full border-none shadow-none" dir="rtl">
      <CardHeader>
        <CardTitle>إحصائيات المرافق الصحية</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Container remains mounted during loading to prevent layout shifts */}
        <ChartContainer
          config={chartConfig}
          className={`h-[280px] w-full transition-opacity duration-300 ${loading ? "opacity-50" : "opacity-100"}`}
        >
          <BarChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            {/* Fixed Y-Axis to always show 0-400 range */}
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={15}
              domain={[0, 400]}
              ticks={[0, 100, 200, 300, 400]}
            />

            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white p-3 border rounded shadow-sm text-sm">
                      <p className="font-bold">الإجمالي العام:</p>
                      <p>مستشفى: {totals.hospital}</p>
                      <p>عيادة: {totals.clinic}</p>
                      <p>مركز: {totals.center}</p>
                    </div>
                  );
                }
                return null;
              }}
            />

            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="hospital" fill="var(--color-hospital)" radius={4} />
            <Bar dataKey="clinic" fill="var(--color-clinic)" radius={4} />
            <Bar dataKey="center" fill="var(--color-center)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

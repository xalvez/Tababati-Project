"use client";

import { Pie, PieChart, Label } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useEffect, useState, useMemo } from "react";

export function ChartPieDonut({
  token,
  selectedDate,
}: {
  token: string | null;
  selectedDate: string;
}) {
  const [stats, setStats] = useState({
    maleCount: 0,
    femaleCount: 0,
    totalPatients: 0,
    malePercent: 0,
    femalePercent: 0,
  });

  useEffect(() => {
    if (!token || !selectedDate) return;

    fetch(
      `http://192.168.1.132:3000/dashboard/gender-stats?selectedDate=${selectedDate}`,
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
          setStats(response.data);
        }
      })
      .catch((err) => console.error("Fetch error:", err));
  }, [token, selectedDate]);

  // Handle empty state: visual ring if no patients
  const chartData = useMemo(() => {
    if (stats.totalPatients === 0) {
      return [{ name: "Empty", value: 1, fill: "#e5e7eb" }];
    }
    return [
      { name: "Male", value: stats.maleCount, fill: "var(--chart-2)" },
      { name: "Female", value: stats.femaleCount, fill: "var(--chart-4)" },
    ];
  }, [stats]);

  return (
    <Card className="w-full max-h-[350px]   border-none bg-white">
      <CardHeader className="items-center pb-0">
        <CardTitle>Gender Distribution</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 pb-4">
        <ChartContainer
          config={{}}
          className="mx-auto aspect-square max-h-[300px] w-full"
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={70}
              outerRadius={100}
              strokeWidth={stats.totalPatients === 0 ? 0 : 5}
              stroke={stats.totalPatients === 0 ? "#e5e7eb" : "none"}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          dy="-0.5em"
                          className="fill-foreground text-3xl font-bold"
                        >
                          {stats.totalPatients}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          dy="1.5em"
                          className="fill-muted-foreground text-sm"
                        >
                          {stats.totalPatients === 0 ? "No Data" : "Total"}
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

        {/* Displaying Counts and Percentages */}
        <div className="flex justify-center gap-8 mt-4">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[var(--chart-2)]" />
              <span className="font-semibold">Male</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {stats.maleCount} ({stats.malePercent}%)
            </span>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[var(--chart-4)]" />
              <span className="font-semibold">Female</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {stats.femaleCount} ({stats.femalePercent}%)
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

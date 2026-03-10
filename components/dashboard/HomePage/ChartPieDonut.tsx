"use client";

import { Pie, PieChart, Label } from "recharts";
import { Card, CardContent, CardFooter } from "@/components/ui/PieChart/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/PieChart/chart";
import { useEffect, useState } from "react";

const chartConfig = {
  Male: { label: "Male", color: "var(--chart-2)" },
  Female: { label: "Female", color: "var(--chart-4)" },
} satisfies ChartConfig;

export function ChartPieDonut({ token }: { token: string | null }) {
  const [data, setData] = useState<any[]>([]);
  const [maxLabel, setMaxLabel] = useState("");
  const [counts, setCounts] = useState({ male: 0, female: 0 });

  useEffect(() => {
    // Only fetch if token exists
    if (!token) {
      console.log("No token provided");
      return;
    }

    fetch("http://192.168.1.129:3001/api/v1/doctors/stats/patients/gender", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`, // Use the passed token
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((apiData) => {
        const { male, female } = apiData.gender;
        setCounts({ male: male.count, female: female.count });

        const formattedData = [
          { name: "Male", value: male.count, fill: "var(--chart-2)" },
          { name: "Female", value: female.count, fill: "var(--chart-4)" },
        ].filter((item) => item.value > 0);

        setData(formattedData);

        // Find max percentage to display in center
        const highest = formattedData.reduce((prev, current) =>
          prev.value > current.value ? prev : current,
        );
        setMaxLabel(
          `${((highest.value / apiData.totalPatients) * 100).toFixed(0)}%`,
        );
      })
      .catch((err) => console.error("Fetch error:", err));
  }, [token]);

  return (
    <Card className="flex flex-col shadow-medium rounded-[10px] bg-white 2xl:h-[400px]">
      <CardContent className="flex-1 p-10">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square w-full h-[150px] lg:h-[190px] 2xl:h-[290px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius="70%"
              outerRadius="100%"
              strokeWidth={2}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    const { cx, cy } = viewBox;
                    return (
                      <text
                        x={cx}
                        y={cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={cx}
                          y={cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {maxLabel}
                        </tspan>
                      </text>
                    );
                  }
                  return null;
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-4 text-sm pb-6">
        <div className="flex gap-12">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-[var(--chart-2)]" />
            <div className="flex flex-col">
              <span className="font-medium">ذكر</span>
              <span className="text-xs text-muted-foreground">
                {counts.male} Patients
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-[var(--chart-4)]" />
            <div className="flex flex-col">
              <span className="font-medium">انثى</span>
              <span className="text-xs text-muted-foreground">
                {counts.female} Patients
              </span>
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}

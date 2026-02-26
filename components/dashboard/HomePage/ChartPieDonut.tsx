"use client";

import { TrendingUp } from "lucide-react";
import { Pie, PieChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/PieChart/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/PieChart/chart";

export const description = "A donut chart";

const chartData = [
  { browser: "Male", visitors: 375, fill: "var(--color-Male)" },
  { browser: "Female", visitors: 200, fill: "var(--color-Female)" },
];

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  Male: {
    label: "Male",
    color: "var(--chart-2)",
  },
  Female: {
    label: "Female",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig;

export function ChartPieDonut() {
  return (
    <Card className="flex flex-col shadow-midium rounded-[10px] bg-white">
      {/* <CardHeader className="items-center pb-0">
        <CardTitle>Pie Chart - Donut</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader> */}
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square w-full h-[200px] lg:h-[220px] 2xl:h-[230px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
data={chartData}
  dataKey="visitors"
  nameKey="browser"
  /* Change this value to adjust thickness:
     - "80%" will make the circle very thin.
     - "40%" will make the circle very thick.
  */
  innerRadius="70%" 
  outerRadius="100%" // Keeps the outer edge at the container limit
  strokeWidth={5}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-1 text-sm">
        <div className="flex gap-20">
          {/* First Item */}
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <span className="font-medium">ذكر</span>
          </div>

          {/* Second Item */}
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-[var(--chart-4)]" />
            <span className="font-medium">انثى</span>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}

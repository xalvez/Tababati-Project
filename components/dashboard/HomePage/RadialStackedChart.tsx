"use client";

import { Hospital, TrendingUp } from "lucide-react";
import { Label, PolarRadiusAxis, RadialBar, RadialBarChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/RadialStackedChart/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/RadialStackedChart/chart";

export const description = "A radial chart with stacked sections";

const chartData = [{ month: "january", Hospital: 560, Center: 270 , Clinic: 150}];

const chartConfig = {
  Hospital: {
    label: "الشمفى",
    color: "var(--chart-2)",
  },
  Center: {
    label: "المركز",
    color: "var(--chart-4)",
  },
  Clinic: {
    label: "العيادة",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export function RadialStackedChart() {
  const totalVisitors = chartData[0].Hospital + chartData[0].Center + chartData[0].Clinic;

  return (
    <Card className="flex flex-col shadow-midium rounded-[10px] bg-white">
      <CardContent className="relative top-9 flex flex-1 items-center pb-0">
        <ChartContainer
          config={chartConfig}
          className="h-[180px] aspect-square w-full max-w-[250px]"
        >
          <RadialBarChart
            data={chartData}
            endAngle={180}
            innerRadius={80}
            outerRadius={130}
          >
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle">
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) - 16}
                          className="fill-foreground text-2xl font-bold"
                        >
                          {totalVisitors.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 4}
                          className="fill-muted-foreground"
                        >
                          Visitors
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </PolarRadiusAxis>
            <RadialBar
              dataKey="Hospital"
              stackId="a"
              cornerRadius={5}
              fill="var(--color-Hospital)"
              className="stroke-transparent stroke-2"
            />
            <RadialBar
              dataKey="Center"
              fill="var(--color-Center)"
              stackId="a"
              cornerRadius={5}
              className="stroke-transparent stroke-2"
            />
            <RadialBar
              dataKey="Clinic"
              fill="var(--color-Clinic)"
              stackId="a"
              cornerRadius={5}
              className="stroke-transparent stroke-2"
            />
          </RadialBarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

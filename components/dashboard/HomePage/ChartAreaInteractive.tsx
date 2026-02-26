"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/AreaChart/card'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/AreaChart/chart'

export const description = "An interactive area chart"

const chartData = [
  // 24-06: Mobile is the highest
  { date: "2024-06-24", Clinic: 120, Hospital: 120, Center: 120 }, 
  
  // 25-06: Desktop takes a massive lead (Conflict point)
  { date: "2024-06-25", Clinic: 580, Hospital: 580, Center: 580 }, 
  
  // 26-06: Center becomes the highest (Cross-over point)
  { date: "2024-06-26", Clinic: 200, Hospital: 310, Center: 200 }, 
  
  // 27-06: All three converge close together (Visual chaos)
  { date: "2024-06-27", Clinic: 310, Hospital: 310, Center: 310 }, 
  
  // 28-06: Mobile crashes while Desktop rises
  { date: "2024-06-28", Clinic: 490, Hospital: 80, Center: 250 }, 
  
  // 29-06: Center and Mobile switch places
  { date: "2024-06-29", Clinic: 150, Hospital: 410, Center: 120 }, 
  
  // 30-06: Sharp peak for Center, Desktop falls to minimum
  { date: "2024-06-30", Clinic: 90, Hospital: 280, Center: 600 },
]

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  Clinic: {
    label: "العيادة",
    color: "var(--chart-1)",
  },
  Hospital: {
    label: "المشفى",
    color: "var(--chart-2)",
  },
  Center: {
    label: "المركز",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig

export function ChartAreaInteractive() {
  const filteredData = React.useMemo(() => {
    const referenceDate = new Date("2024-06-30")
    const startDate = new Date(referenceDate)
    startDate.setDate(startDate.getDate() - 7)
    
    return chartData.filter((item) => {
      const date = new Date(item.date)
      return date >= startDate
    })
  }, [])

  return (
    /* Added h-full to Card to allow it to stretch if the parent container grows */
    <Card className="pt-0 rounded-[10px] bg-white shadow-midium h-full flex flex-col">
      <CardHeader className="flex flex-col items-start gap-2 space-y-0 border-b py-4 sm:flex-row">
        <div className="grid flex-1 gap-1">
          <CardTitle className="text-lg font-black text-slate-800">إحصائيات المواعيد للأسبوع الحالي</CardTitle>
          <CardDescription className="text-xs font-bold text-slate-500">
            يعرض هذا المخطط المواعيد المكتملة والمُلغاة خلال الأيام السبعة الماضية لتحليل الأداء الأسبوعي.
          </CardDescription> 
        </div>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6 flex-1">
        <ChartContainer
          config={chartConfig}
          /* CHANGE: 
             - h-[300px] for mobile
             - h-[400px] for laptops (lg)
             - h-[500px] for 24-inch monitors (2xl)
          */
          className="aspect-auto h-[300px] lg:h-[400px] 2xl:h-[350px] w-full"
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillHospital" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-Hospital)" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="var(--color-Hospital)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="fillClinic" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-Clinic)" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="var(--color-Clinic)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="fillCenter" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-Center)" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="var(--color-Center)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="4 4" opacity={0.5} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("ar-EG", {
                  weekday: "short",
                })
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("ar-EG", {
                      month: "long",
                      day: "numeric",
                      year: "numeric"
                    })
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="Center"
              type="natural"
              fill="url(#fillCenter)"
              stroke="var(--color-Center)"
              strokeWidth={3}
              stackId="a"
            />
            <Area
              dataKey="Clinic"
              type="natural"
              fill="url(#fillClinic)"
              stroke="var(--color-Clinic)"
              strokeWidth={3}
              stackId="a"
            />
            <Area
              dataKey="Hospital"
              type="natural"
              fill="url(#fillHospital)"
              stroke="var(--color-Hospital)"
              strokeWidth={3}
              stackId="a"
            />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
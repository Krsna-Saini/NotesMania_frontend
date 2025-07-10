"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// Your data
const views = [
  { viewedAt: 1752168815467 },
  { viewedAt: 1752168847455 },
  { viewedAt: 1752168878160 },
  { viewedAt: 1752168886990 },
  { viewedAt: 1752168890322 },
  { viewedAt: 1752168900091 },
  { viewedAt: 1752168903834 },
  { viewedAt: 1752168907777 },
  { viewedAt: 1752168910769 },
  { viewedAt: 1752168914020 },
]

const visitors = [
  { visitedAt: 1752168815467 }
]

// Helper to group counts by time (minute)
function groupByTime<T extends Record<K, number>, K extends keyof T>(
  data: T[],
  timeKey: K
) {
  const map = new Map<string, number>()

  for (const item of data) {
    const date = new Date(item[timeKey])
    const label = date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })

    map.set(label, (map.get(label) || 0) + 1)
  }

  return map
}

// Merge two maps into one dataset
function mergeData(
  viewsMap: Map<string, number>,
  visitorsMap: Map<string, number>
) {
  const times = new Set([...viewsMap.keys(), ...visitorsMap.keys()])

  const merged: { time: string; views: number; visitors: number }[] = []

  times.forEach((time) => {
    merged.push({
      time,
      views: viewsMap.get(time) || 0,
      visitors: visitorsMap.get(time) || 0,
    })
  })

  return merged.sort((a, b) => a.time.localeCompare(b.time))
}

// Final chart config
const chartConfig = {
  views: {
    label: "Views",
    color: "var(--chart-1)",
  },
  visitors: {
    label: "Visitors",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export function ChartAreaInteractive() {
  const [timeRange, setTimeRange] = React.useState("90d")

  // Convert and merge data
  const viewMap = groupByTime(views.map((v) => ({ timestamp: v.viewedAt })), "timestamp")
  const visitorMap = groupByTime(visitors.map((v) => ({ timestamp: v.visitedAt })), "timestamp")
  const mergedData = mergeData(viewMap, visitorMap)

  return (
    <Card className="pt-0">
      <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
        <div className="grid flex-1 gap-1">
          <CardTitle>Blog Views & Visitors</CardTitle>
          <CardDescription>Live tracking from last {timeRange}</CardDescription>
        </div>
        <Select value={timeRange} onValueChange={(v) => setTimeRange(v)}>
          <SelectTrigger className="hidden w-[160px] rounded-lg sm:ml-auto sm:flex">
            <SelectValue placeholder="Last 90 days" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="90d">Last 90 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="1d">Last 1 days</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>

      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
          <AreaChart data={mergedData}>
            <defs>
              <linearGradient id="fillViews" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillVisitors" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0.1} />
              </linearGradient>
            </defs>

            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={16}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => `${value}`}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="views"
              type="monotone"
              fill="url(#fillViews)"
              stroke="var(--chart-1)"
            />
            <Area
              dataKey="visitors"
              type="monotone"
              fill="url(#fillVisitors)"
              stroke="var(--chart-2)"
            />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

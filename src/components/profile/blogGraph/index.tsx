"use client"

import { TrendingUp } from "lucide-react"
import {
    CartesianGrid,
    LabelList,
    Line,
    LineChart,
    ResponsiveContainer,
    XAxis,
    YAxis,
} from "recharts"

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"

export const description = "A line chart with labels showing blog posts over time"

const chartConfig = {
    desktop: {
        label: "Blogs",
        color: "var(--chart-1)",
    },
} satisfies ChartConfig

type BlogData = {
    [date: string]: number
}

function calculateTrend(data: number[]): number {
    if (data.length < 2) return 0
    const first = data[0]
    const last = data[data.length - 1]
    if (first === 0) return 100
    return +(((last - first) / first) * 100).toFixed(1)
}

export function ChartLineLabel({ blogData }: { blogData: BlogData }) {
    const data = Object.entries(blogData).map(([date, blogs]) => ({
        date,
        blogs,
    }))

    const trend = calculateTrend(data.map((d) => d.blogs))

    return (
        <Card>
            <CardHeader>
                <CardTitle>Blog Activity</CardTitle>
                <CardDescription>Number of blog posts (Jan - Jun 2024)</CardDescription>
            </CardHeader>

            <CardContent >
                {data.length === 0 ? (
                    <div className="flex h-full items-center justify-center text-muted-foreground">
                        No blog data available
                    </div>
                ) : (
                    <ChartContainer config={chartConfig}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart
                                data={data}
                                accessibilityLayer
                                margin={{ top: 20, right: 20, left: 12, bottom: 20 }}
                            >
                                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                                <XAxis
                                    
                                    dataKey="date"
                                    tickFormatter={(value) =>
                                        new Date(value).toLocaleDateString("en-US", {
                                            weekday: "short",
                                        })
                                    }
                                    tickLine={false}
                                    axisLine={false}
                                    tickMargin={10}
                                />

                                <YAxis
                                    allowDecimals={false}
                                    tickLine={false}
                                    axisLine={false}
                                    tickMargin={10}
                                />
                                <ChartTooltip
                                    cursor={{ strokeDasharray: "3 3" }}
                                    content={<ChartTooltipContent indicator="line" />}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="blogs"
                                    stroke="var(--color-desktop)"
                                    strokeWidth={2}
                                    dot={{ r: 4, strokeWidth: 2, fill: "var(--color-desktop)" }}
                                    activeDot={{ r: 6 }}
                                >
                                    <LabelList
                                        dataKey="blogs"
                                        position="top"
                                        className="fill-foreground font-medium"
                                        fontSize={12}
                                    />
                                </Line>
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                )}
            </CardContent>

            <CardFooter className="flex-col items-start gap-2 text-sm">
                {data.length > 1 && (
                    <div className="flex items-center gap-2 font-medium leading-none">
                        Trending up by {trend}%{" "}
                        <TrendingUp className="h-4 w-4 text-green-500" />
                    </div>
                )}
                <div className="text-muted-foreground leading-none">
                    Showing blog post count for the last {data.length} days
                </div>
            </CardFooter>
        </Card>
    )
}

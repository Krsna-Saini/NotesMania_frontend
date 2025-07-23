import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function SectionCards({ totalBlogs, totalViews, totalVisitors, blogsTrend, visitorsTrend, viewsTrend }: {
  totalViews: number,
  totalBlogs: number,
  totalVisitors: number,
  viewsTrend?: number,
  visitorsTrend?: number,
  blogsTrend?: number
}) {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-3">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Total Blogs</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {totalBlogs}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              {
                blogsTrend && blogsTrend > 0 ? (
                  <IconTrendingUp />

                ) : (
                  <IconTrendingDown />
                )
              }
              {blogsTrend ? `${blogsTrend}%` : "N/A"}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            blogs up this month {
              blogsTrend && blogsTrend > 0 ? (
                <IconTrendingUp className="size-4" />
              ) : (
                <IconTrendingDown className="size-4" />
              )
            }
          </div>
          <div className="text-muted-foreground">
            {
              blogsTrend ? (
                blogsTrend > 0 ? "Keep up the good work!" : "Needs improvement"
              ) : "No data available"
            }
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Total views</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {totalViews}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              {
                viewsTrend && viewsTrend > 0 ? (
                  <IconTrendingUp />

                ) : (
                  <IconTrendingDown />
                )
              }
              {viewsTrend ? `${viewsTrend}%` : "N/A"}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            views up this month{
              viewsTrend && viewsTrend > 0 ? (
                <IconTrendingUp className="size-4" />
              ) : (
                <IconTrendingDown className="size-4" />
              )
            }
          </div>
          <div className="text-muted-foreground">
            {
              viewsTrend ? (
                viewsTrend > 0 ? "Great engagement!" : "Needs more visibility"
              ) : "No data available"
            }
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Active Visitors</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {totalVisitors}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              {
                visitorsTrend && visitorsTrend > 0 ? (
                  <IconTrendingUp />
                ) : (
                  <IconTrendingDown />
                )
              }
              {visitorsTrend ? `${visitorsTrend}%` : "N/A"}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            visitors up this month {
              visitorsTrend && visitorsTrend > 0 ? (
                <IconTrendingUp className="size-4" />
              ) : (
                <IconTrendingDown className="size-4" />
              )
            }
          </div>
          <div className="text-muted-foreground">
            {
              visitorsTrend ? (
                visitorsTrend > 0 ? "Keep attracting more visitors!" : "Needs more traffic"
              ) : "No data available"
            }
          </div>
        </CardFooter>
      </Card>
    </div>

  )
}

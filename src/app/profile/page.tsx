'use client';
import { useSelector } from 'react-redux';
import { themeStatetype } from '@/state/Global';
import { useGetBlogsByUserQuery } from '@/state/Api/blog'
import { AppSidebar } from "@/components/profile/Sidebar/app-sidebar"
import { ChartAreaInteractive } from "@/components/profile/chart/chart-area-interactive"
import { SectionCards } from "@/components/profile/section-card/section-cards"
import { BlogsHeader } from "@/components/profile/blogs-header/blogs-header"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { ProfileHeader } from '@/components/profile/user-profile-header';
import ProfileCard from '@/components/profile/profile-card';
import { ChartBarInteractive } from '@/components/profile/barGraph';
import { ChartLineLabel } from '@/components/profile/blogGraph';
export default function ProfilePage() {

  const user = useSelector((state: { global: themeStatetype }) => state.global.user);
  const {
    data,
  } = useGetBlogsByUserQuery(user.id);

  const BlogArray = data?.data?.getBlogsByUser;
  const chartData: Array<{ date: string, views: number, visitors: number }> = []
  const viewsData: { [date: string]: number } = {};
  const visitorsData: { [date: string]: number } = {};
  const blogData: { [date: string]: number } = {};
  // collecting viewsData and Visitors Data
  BlogArray?.forEach((item) => {
    item.views.forEach((item) => {
      console.log(item.viewedAt)
      const date = new Date(Number(item.viewedAt)).toISOString().split('T')[0]
      viewsData[date] = (viewsData[date] || 0) + 1;
    })
    item.visitors.forEach((item) => {
      const date = new Date(Number(item.visitedAt)).toISOString().split('T')[0];
      visitorsData[date] = (visitorsData[date] || 0) + 1;
    })
    const date = new Date((item.createdAt)).toISOString().split('T')[0];
    blogData[date] = (blogData[date] || 0) + 1;
  })

  // Merging viewsData and visitorsData into chartData
  const allDates = new Set<string>([
    ...Object.keys(viewsData),
    ...Object.keys(visitorsData)
  ]);

  // Fill chartData with dates and corresponding views and visitors
  [...allDates].sort().forEach(date => {
    chartData.push({
      date,
      views: viewsData[date] || 0,
      visitors: visitorsData[date] || 0
    });
  });

  // Sorting chartData by date
  const totalViews = BlogArray?.reduce((sum, item) => {
    return sum + item.views.length
  }, 0) || 0;

  // Calculate total visitors and blogs
  const totalVisitors = BlogArray?.reduce((sum, item) => {
    return sum + item.visitors.length
  }, 0) || 0;

  // Calculate total blogs
  const totalBlogs = BlogArray?.length || 0;

  // Calculate trend for blogs
  function calculateTrend(data: number[]): number {
    if (data.length < 2) return 0
    const first = data[0]
    const last = data[data.length - 1]
    if (first === 0) return 100
    return +(((last - first) / first) * 100).toFixed(1)
  }

  const viewsTrend = calculateTrend((chartData.map((item)=>item.views)));
  const visitorsTrend = calculateTrend((chartData.map((item)=>item.visitors)));
  const blogsTrend = calculateTrend(Object.values(blogData));


  return (
    <div className="min-h-screen absolute top-0 w-full flex justify-center">

      <SidebarProvider
        style={
          {
            "--sidebar-width": "calc(var(--spacing) * 72)",
            "--header-height": "calc(var(--spacing) * 12)",
          } as React.CSSProperties
        }
      >
        <AppSidebar variant="inset" />
        <SidebarInset>
          <ProfileHeader />
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <ProfileCard />
          </div>
          <BlogsHeader/>
          <div className="flex flex-1 flex-col">
            <div className="@container/main flex flex-1 flex-col gap-2">
              <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                <SectionCards blogsTrend={blogsTrend} viewsTrend={viewsTrend} visitorsTrend={visitorsTrend} totalVisitors={totalVisitors} totalBlogs={totalBlogs} totalViews={totalViews} />
                <div className="px-4 lg:px-6">
                  <ChartAreaInteractive chartData={chartData} />
                </div>
                <div className="px-4 lg:px-6 flex gap-3 xl:flex-row flex-col ">
                  <div className=' py-2 xl:w-1/2'>
                    <ChartBarInteractive chartData={chartData} />
                  </div>
                  <div className='py-2 xl:w-1/2'>
                    <ChartLineLabel blogData={blogData} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

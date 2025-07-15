'use client';
import { useSelector } from 'react-redux';
import { themeStatetype } from '@/state/Global';
import { useGetBlogsByIdQuery, useGetBlogsByUserQuery } from '@/state/Api/blog'
import { AppSidebar } from "@/components/profile/Sidebar/app-sidebar"
import { ChartAreaInteractive } from "@/components/profile/chart/chart-area-interactive"
import { SectionCards } from "@/components/profile/section-card/section-cards"
import { SiteHeader } from "@/components/profile/document-header/site-header"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { ProfileHeader } from '@/components/profile/user-profile-header';
import ProfileCard from '@/components/profile/profile-card';
export default function ProfilePage() {

  useEffect(() => {
    toast.info("This page is under construction")
  }, [])

  const user = useSelector((state: { global: themeStatetype }) => state.global.user);
  const [isOpen, setIsOpen] = useState<boolean>(true)
  const searchParams = useSearchParams();
  const blogId = String(searchParams.get("id"));

  const {
    data: blogData,
    error: blogError
  } = useGetBlogsByIdQuery(blogId, {
    skip: !blogId
  }
  )
  const {
    data,
    isLoading
  } = useGetBlogsByUserQuery(user.id);

  const BlogArray = data?.data?.getBlogsByUser;

  const totalViews = BlogArray?.reduce((sum, item) => {
    return sum + item.views.length
  }, 0) || 0;

  const totalVisitors = BlogArray?.reduce((sum, item) => {
    return sum + item.visitors.length
  }, 0) || 0;

  const totalBlogs = BlogArray?.length || 0;


  console.log(totalBlogs, totalVisitors, totalViews, blogData, blogError);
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
          <SiteHeader />
          <div className="flex flex-1 flex-col">
            <div className="@container/main flex flex-1 flex-col gap-2">
              <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                <SectionCards totalVisitors={totalVisitors} totalBlogs={totalBlogs} totalViews={totalViews} />
                <div className="px-4 lg:px-6">
                  <ChartAreaInteractive />
                </div>
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

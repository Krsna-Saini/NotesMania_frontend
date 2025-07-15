"use client"

import { Button } from "@/components/ui/button"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { CreateBlogDialog } from "@/components/blog/CreateBlog"
import Link from "next/link"
import { ForwardRefExoticComponent, RefAttributes } from "react"
import { LucideProps } from "lucide-react"
import CustomSwitch from "@/components/AI-Assistant/CostomSwitch"
import { useDispatch, useSelector } from "react-redux"
import { themeStatetype } from "@/state/Global"
import { toggleDarkMode } from "@/state/Global"
export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>
  }[]
}) {
  const isDarkMode = useSelector((state: { global: themeStatetype }) => state.global.darkMode)
  const dispatch = useDispatch()

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          <SidebarMenuItem className="flex items-center justify-between">
            <CreateBlogDialog />
            <Button
              className="p-2 group-data-[collapsible=icon]:opacity-0 bg-accent"
              variant="outline"
            >
              Darkmode
              <CustomSwitch checked={isDarkMode} onChange={() => {
                dispatch(toggleDarkMode())
              }} />
            </Button>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton tooltip={item.title}>

                {item.icon && <item.icon />}
                <Link href={item.url}>
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup >
  )
}

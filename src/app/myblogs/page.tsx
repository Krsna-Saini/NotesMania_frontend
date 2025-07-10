"use client"
import React from 'react'
import { useGetBlogsByUserQuery } from '@/state/Api/blog'
import { useSelector } from 'react-redux'
import { themeStatetype } from '@/state/Global'
// import { ChartAreaInteractive } from '@/components/blog/AreaChart'
const Myblogs = () => {
    const userId = useSelector((state: { global: themeStatetype }) => state.global.user.id)
    const {
        data,
        error
    } = useGetBlogsByUserQuery(userId)
    console.log(data, error)

    return (
        <div>
            {/* <ChartAreaInteractive /> */}
            underconstruction
        </div>
    )
}

export default Myblogs
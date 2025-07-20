/* eslint-disable @next/next/no-img-element */
import { Iblog } from "@/lib/utils";
import { format } from "date-fns";
import React from "react";

const FeatureCard = ({ data, handleShowDetail }: {
    data: Iblog,
    handleShowDetail: (data: Iblog) => void
}) => {
    return (
        <div
            onClick={() => {
                handleShowDetail(data)
            }}
            className='flex gap-3 cursor-pointer'
        >
            <img src={data.coverImage.fileUrl} alt="" className='size-32 min-w-32 object-center rounded-3xl' />
            <div className='flex flex-col space-y-3 py-2'>
                <span className='text-sm text-neutral-800 dark:text-gray-200'>
                    {format(new Date(Number(data.createdAt)), "MMMM d, yyyy")}
                </span>
                <h1 className='line-clamp-3 font-bold '>{data.heading}</h1>
            </div>
        </div>
    )
}

export default FeatureCard
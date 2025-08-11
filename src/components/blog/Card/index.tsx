/* eslint-disable @next/next/no-img-element */
import React from "react"
import { Iblog } from "@/lib/utils"
import { useRouter } from "next/navigation"
import { ArrowRight } from "lucide-react"

const CardComponent = ({ data, handleShowDetail }: {
    data: Iblog,
    handleShowDetail: (data: Iblog) => void
}) => {
    const router=useRouter();
    return (
        <div className="max-w-xs w-full group/card">
            <div
                className={
                    `overflow-hidden relative card h-110 rounded-md shadow-xl  max-w-xs mx-auto backgroundImage flex flex-col justify-between p-4 bg-cover`
                }
                style={{ backgroundImage: `url(${data.coverImage.fileUrl})` }}
            >
                <div className="absolute w-full h-full top-0 left-0 transition duration-300 group-hover/card:bg-black opacity-60"></div>
                <div className="flex flex-row items-center space-x-2 z-10">
                    <img
                        height="100"
                        width="100"
                        alt="Avatar"
                        src={data.creator.profileImageUrl ? data.creator.profileImageUrl : "/meeting4.jpg"}
                        className="h-10 w-10 rounded-full border-2 object-cover"
                    />
                    <div className="flex flex-col">
                        <p className="font-normal text-base text-gray-50 relative z-10">
                            {data.creator.username}
                        </p>
                        <p className="text-sm text-gray-400">{data.creator.email}</p>
                    </div>
                </div>

                <div className="text content ">
                    <div className='w-full flex-wrap flex gap-1 relative z-10'>
                        {
                            data.tags && data.tags?.slice(0, 2).map((item, index) => {
                                return (
                                    <span className='bg-white text-sm text-black p-1 rounded ' key={index}>
                                        {item}
                                    </span>
                                )
                            })
                        }
                        {
                            data.tags?.length && data.tags?.length > 2 && (
                                <span className='bg-white text-sm text-black p-1 rounded '>
                                    +{data.tags?.length - 2} more
                                </span>
                            )
                        }
                    </div>
                    <h1 className="font-bold text-lg md:text-xl  text-gray-50 relative z-10 line-clamp-2">
                        {data.heading}
                    </h1>
                    <p className="font-normal text-sm text-gray-50 relative z-10 mt-4 line-clamp-3">
                        {data.content}
                    </p>
                    <div className='relative z-10 w-full flex items-center justify-between '>
                       <button
                            onClick={() => router.push(`blogs/${data._id}`)}
                            className='hover:-translate-y-0.5 transition-all duration-300 hover:scale-105 flex items-center cursor-pointer bg-white text-black text-sm p-2 py-1 mt-2 rounded-lg'>
                            Visit
                            <ArrowRight size={15}/>
                        </button>
                        <button
                            onClick={() => handleShowDetail(data)}
                            className='hover:-translate-y-1 cursor-pointer bg-white text-black text-sm p-2 py-1 mt-2 rounded-lg'>
                            Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CardComponent
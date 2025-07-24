/* eslint-disable @next/next/no-img-element */
import { LinkPreview } from "@/components/ui/link-preview";
import { Iblog } from "@/lib/utils";
import { format } from "date-fns";
import { X } from "lucide-react";
import React from "react";
import Markdown from "react-markdown";
import { MarkdownClasses } from "@/lib/utils";
const ShowDetails = ({ showData, onClose }: {
    showData: Iblog | null,
    onClose: () => void
}) => {
    console.log(showData)
    if (!showData) return null;
    return (
        <div className="fixed text-start inset-0 bg-black/50 z-50 flex items-center justify-center overflow-y-auto p-3">
            <div className="relative bg-accent rounded-3xl w-full md:max-w-4xl xl:max-w-6xl max-h-[90vh] overflow-y-auto md:overflow-y-clip p-4 md:p-10 shadow-2xl">

                <div className='w-full flex justify-end '>
                    <X onClick={onClose} className='cursor-pointer' />
                </div>
                <div className='flex relative md:flex-row flex-col gap-3'>
                    <div className=' h-fit'>
                        <img src={showData.coverImage.fileUrl} height={600} width={600} alt="coverImage" className='object-cover min-w-80 md:min-w-90 max-h-[50vh] md:max-h-[70vh] h-full rounded-2xl' />
                    </div>
                    <div className='flex flex-col space-y-5 relative'>
                        <div className="flex flex-row items-center space-x-2 z-10">
                            <img
                                height="100"
                                width="100"
                                alt="Avatar"
                                src={showData.creator.profileImageUrl ? showData.creator.profileImageUrl : "/meeting4.jpg"}
                                className="h-10 w-10 rounded-full border-2 object-cover"
                            />
                            <div className="flex flex-col">
                                <p className="font-normal text-base relative z-10">
                                    {showData.creator.username}
                                </p>
                                <p className="text-sm text-gray-400">{showData.creator.email}</p>
                            </div>
                        </div>
                        <div className='flex flex-col space-y-5 max-h-fit md:max-h-[60vh] overflow-y-auto'>
                            <div className='space-y-2 mt-5 '>
                                <div className='w-full flex-wrap flex gap-1'>
                                    {
                                        showData.tags && showData.tags?.map((item, index) => {
                                            return (
                                                <span className='bg-accent-foreground  text-sm text-accent p-1 rounded ' key={index}>
                                                    {item}
                                                </span>
                                            )
                                        })
                                    }
                                </div>
                                <h1 className='text-xl md:text-3xl lg:text-5xl font-bold'>{showData.heading}</h1>
                                <div className={MarkdownClasses}>
                                    <Markdown>{showData.content}</Markdown>
                                </div>
                            </div>
                            {showData.externalLinks && showData.externalLinks?.length > 0 && (
                                <div>
                                    <h2 className="text-xl font-semibold mb-2">Links</h2>
                                    <ul className="space-y-2 list-disc list-inside">
                                        {showData?.externalLinks?.map((item, index) => (
                                            <li key={index}>
                                                <LinkPreview
                                                    url={item.link}
                                                    className=" text-blue-400 font-bold  hover:underline"
                                                >
                                                    {item.linkTitle || item.link}
                                                </LinkPreview>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground items-end justify-end">
                            <span>👁️ {showData.views?.length || 0} views</span>
                            <span>
                                📅 {format(new Date(Number(showData.createdAt)), "MMMM d, yyyy")}
                            </span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default ShowDetails
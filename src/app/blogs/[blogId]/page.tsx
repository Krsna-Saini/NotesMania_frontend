"use client"

import React, { useState } from 'react'
import { useGetBlogsByIdQuery } from '@/state/Api/blog'
import { useParams } from 'next/navigation';
import { LinkPreview } from '@/components/ui/link-preview';
import Markdown from 'react-markdown';
import { MarkdownClasses } from '@/lib/utils';
import { format } from 'date-fns';
import { Eye, MessageCircle, Share2 } from 'lucide-react';
import { Iblog } from '@/lib/utils';
import MarkdownEditor from '@/components/blog/Editor/input-box';
import CommentSection from '@/components/blog/RenderComment/comment-section';
const BlogById = () => {
  const { blogId }: { blogId: string } = useParams();
  const { data } = useGetBlogsByIdQuery(blogId)
  const showData:Iblog = data?.data?.getBlogById || {}

  const [showDetail, setShowDetails] = useState(false);
  
  if (!data) return <div>loading</div>
  return (
    <div className="relative bg-accent rounded-3xl w-full px-4 md:px-10 lg:px-30 pt-10 shadow-2xl">

      {/* Profile and upload date */}
      <div className="flex flex-row items-center space-x-2 z-10 mb-8">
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
            <span className='text-xs ml-2'>. {format(new Date((showData.createdAt)), "MMMM d, yyyy")}</span>
          </p>
          <p className="text-sm text-gray-400">{showData.creator.email}</p>
        </div>
      </div>
      {/* Heading */}
      <h1 className='text-xl md:text-3xl lg:text-4xl font-bold'>{showData.heading}</h1>

      {/* Content */}
      <div className=' relative py-5'>

        {/* Cover Image */}
        <div className=' h-fit w-full flex items-center justify-center bg-neutral-800 dark:bg-neutral-200'>
          <img src={showData.coverImage.fileUrl} height={600} width={600} alt="coverImage" className='object-cover min-w-80 md:min-w-90 max-h-[50vh] md:max-h-[70vh] h-full rounded-2xl' />
        </div>

        {/* content Rendering */}
        <div className='flex flex-col space-y-5 relative'>
          <div className='flex flex-col space-y-5'>
            <div className='space-y-2 mt-5 '>

              {/* Rendering Tags */}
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

              {/* Rendering Content */}
              <div className={`${showDetail ? "h-full" : "max-h-[60vh] overflow-clip "}`}>

                <div className={MarkdownClasses}>
                  <Markdown>{showData.content}</Markdown>
                </div>

                {/* Rendering External Links */}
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

              {/* Handle view Detail */}
              <div className='w-full border-2 border-gray-800 dark:border-gray-300 relative mt-8'>
                <div className='absolute top-1/2 z-10 -translate-y-1/2 left-1/2 -translate-x-1/2'>
                  <button
                    onClick={() => setShowDetails(!showDetail)}
                    className="bg-slate-800 no-underline group cursor-pointer relative shadow-2xl shadow-zinc-900 rounded-full p-px text-xs font-semibold leading-6  text-white inline-block">
                    <span className="absolute inset-0 overflow-hidden rounded-full">
                      <span className="absolute inset-0 rounded-full bg-[image:radial-gradient(75%_100%_at_50%_0%,rgba(56,189,248,0.6)_0%,rgba(56,189,248,0)_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    </span>
                    <div className="relative flex space-x-2 items-center z-10 rounded-full bg-zinc-950 py-0.5 px-4 ring-1 ring-white/10 ">
                      <span>
                        {showDetail ? "Show Less" : "Show More"}
                      </span>
                      <svg
                        fill="none"
                        height="16"
                        viewBox="0 0 24 24"
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M10.75 8.75L14.25 12L10.75 15.25"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </div>
                    <span className="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-emerald-400/0 via-emerald-400/90 to-emerald-400/0 transition-opacity duration-500 group-hover:opacity-40" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Data Info */}
      <div className="flex items-center gap-4 px-4 py-2 my-3">
        <div className="flex items-center gap-2 text-gray-200 dark:text-gray-600 bg-accent-foreground px-3 p-2 rounded-full">
          <Eye className="w-5 h-5" />
          <span className="text-sm font-medium">25</span>
        </div>
        <div className="flex items-center gap-2 text-gray-200 dark:text-gray-600 bg-accent-foreground px-3 p-2 rounded-full">
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm font-medium">30</span>
        </div>
        <div className="flex items-center gap-3 text-gray-200 dark:text-gray-600 bg-accent-foreground px-3 p-2 rounded-full">
          <Share2 className="w-5 h-5" />
          <span className="text-sm font-medium">Share</span>
        </div>
      </div>

      {/* Comment Section */}
        <MarkdownEditor blogId={blogId}/>
        <div className='py-10'>
          <CommentSection blogId={blogId}/>
        </div>
        
    </div>
  )
}

export default BlogById
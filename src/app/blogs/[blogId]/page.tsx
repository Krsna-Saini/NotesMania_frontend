"use client"

import React, { useRef, useState } from 'react'
import { useGetBlogsByIdQuery , useAddCommentMutation} from '@/state/Api/blog'
import { useParams } from 'next/navigation';
import { LinkPreview } from '@/components/ui/link-preview';
import Markdown from 'react-markdown';
import { MarkdownClasses } from '@/lib/utils';
import { format } from 'date-fns';
import { Bold, Italic, Code, Quote, Link as LinkIcon, List as ListIcon, Eye, Info, MessageCircle, Share2 } from 'lucide-react';
import { Iblog } from '@/lib/utils';
import { useSelector } from 'react-redux';
import { themeStatetype } from '@/state/Global';
import { toast } from 'sonner';
const BlogById = () => {
  const { blogId }: { blogId: string } = useParams();
  const { data } = useGetBlogsByIdQuery(blogId)
  const userId=useSelector((state:{global:themeStatetype})=>state.global.user.id);
  const showData:Iblog = data?.data?.getBlogById || {}
  const textareaRef = useRef<HTMLTextAreaElement|null>(null);

  const [showDetail, setShowDetails] = useState(false);
  const [commentValue, setCommentValue] = useState("")
  const [addComment]=useAddCommentMutation();

  const handleSubmit=()=>{
    if(!commentValue.trim() || !userId || !blogId){
      toast.info("Fill the comment ");
      return ;
    }
    addComment({
      userId,
      blogId,
      comment:commentValue
    })
    .unwrap()
    .then((data)=>{
      console.log(data)
      toast.success("Comment added sucessfully");
    })
    .catch((console.log))
  }
  const insertMarkdown = (type:string) => {
    const textarea = textareaRef.current;
    if(!textarea)return ;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = commentValue.slice(start, end);

    let replacement = '';

    switch (type) {
      case 'bold':
        replacement = `**${selectedText || 'bold text'}**`;
        break;
      case 'italic':
        replacement = `*${selectedText || 'italic text'}*`;
        break;
      case 'inline-code':
        replacement = `\`${selectedText || 'code'}\``;
        break;
      case 'quote':
        replacement = `> ${selectedText || 'quote here'}`;
        break;
      case 'link':
        replacement = `[${selectedText || 'link text'}](url)`;
        break;
      case 'ul':
        replacement = `- ${selectedText || 'list item'}`;
        break;
      default:
        break;
    }

    const newValue =
      commentValue.slice(0, start) + replacement + commentValue.slice(end);

    setCommentValue(newValue);

    setTimeout(() => {
      const newPos = start + replacement.length;
      textarea.setSelectionRange(newPos, newPos);
      textarea.focus();
    }, 0);
  };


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
      <div className='space-y-4 w-full mb-5 p-4 border-2 rounded-3xl border-gray-800 dark:border-gray-200'>
        <div className='flex gap-5 '>
          <span>Markdown Editor</span>
          <Info />
        </div>
        <textarea
          ref={textareaRef}
          value={commentValue}
          onChange={(e) => setCommentValue(e.target.value)}
          className='w-full focus:outline-0 focus:ring-0 min-h-10'
          placeholder='Add Comment ... '
        />
        <div className='w-full flex items-center justify-between dark:text-white'>
          <div className="flex gap-2 flex-wrap ">
            <button
              onClick={() => insertMarkdown('bold')}
              className="p-1 md:p-2 rounded-full  hover:bg-gray-300 dark:hover:bg-gray-700"
              title="Bold"
            >
              <Bold size={18} />
            </button>
            <button
              onClick={() => insertMarkdown('italic')}
              className="p-1 md:p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700"
              title="Italic"
            >
              <Italic size={18} />
            </button>
            <button
              onClick={() => insertMarkdown('inline-code')}
              className="p-1 md:p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700"
              title="Inline Code"
            >
              <Code size={18} />
            </button>
            <button
              onClick={() => insertMarkdown('quote')}
              className="p-1 md:p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700"
              title="Blockquote"
            >
              <Quote size={18} />
            </button>
            <button
              onClick={() => insertMarkdown('link')}
              className="p-1 md:p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700"
              title="Insert Link"
            >
              <LinkIcon size={18} />
            </button>
            <button
              onClick={() => insertMarkdown('ul')}
              className="p-1 md:p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700"
              title="Bullet List"
            >
              <ListIcon size={18} />
            </button>
          </div>
          <button 
            onClick={handleSubmit}
            className="md:px-8 md:py-2 p-2 text-sm rounded-full bg-pink-300 font-bold text-white tracking-widest uppercase transform hover:scale-105 hover:bg-[#21e065] transition-colors duration-200">
            Submit
          </button>
        </div>
      </div>
    </div>
  )
}

export default BlogById
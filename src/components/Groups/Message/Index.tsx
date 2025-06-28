import React, { useRef, useEffect, useState } from 'react';
import { messageType } from '@/lib/utils'
import {  Loader2, User } from 'lucide-react'
import Time from '../../Multipurpose/formattedTime/Index'
import SolidTriangle from '@/components/Icons/solidtriangle';
import FilterLinks from '../FilterLinks';
import { motion } from 'framer-motion';
import { handleDownload } from '@/lib/utils';

const MessageComp = ({ message, userMessage, message_location }: { message: messageType, userMessage: boolean, message_location: "top" | "middle" | "bottom" }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [shouldScroll, setShouldScroll] = useState(false);
  const attachments = message.attachments || [];
  const audioFiles = attachments.filter((att) => att.fileType.startsWith("audio"))
  const videoFiles = attachments.filter((att) => att.fileType.startsWith("video"))
  const imageFiles = attachments.filter((att) => att.fileType.startsWith("image"))
  const documentFiles = attachments.filter((att) => !att.fileType.startsWith("audio") && !att.fileType.startsWith("video") && !att.fileType.startsWith("image"))
  useEffect(() => {
    const container = containerRef.current;
    const text = textRef.current;

    if (container && text) {
      setShouldScroll(text.scrollWidth > container.clientWidth);
    }
  }, []);
  return (
    <motion.div
      layout
      initial={{ y: 20, opacity: 0, scale: 0.8 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
      ref={textRef} className='min-w-[250px] relative w-full  rounded-3xl px-1 md:px-2  flex'>

      {/* User and time detail */}

      <div className='p-2 absolute top-0 left-0 -translate-x-8/10'>
        {
          !userMessage && message_location === "top" && (
            <>
              {
                message.sender?.profileImageUrl ?
                  <img src={message.sender.profileImageUrl} alt="profile image" width={100} height={100} className=' size-6 md:size-9 rounded-full object-cover' />
                  :
                  <User className=' size-6 md:size-9  border-2 border-black dark:border-white rounded-full' />
              }
            </>
          )
        }
      </div>
      <div className='flex flex-col w-full mt-2'>
        <div>
          <div className={` ${userMessage ? "gap-2" : "justify-between"}  flex  w-full px-2 `}>
            <p className='text-sm max-w-40 line-clamp-1 dark:text-white'>{userMessage ? "You ," : message.sender?.username}</p>
            <p className='text-sm'>
              <Time commentDate={message.createdAt} />
            </p>
          </div>

          {/* rendering content */}
          <div className={`flex relative my-1 mx-2 flex-col p-1 w-full rounded-xl ${userMessage ? "bg-gray-200 dark:bg-neutral-800" : "bg-gray-100 dark:bg-neutral-700"}`}>
            <div
              className={
                `absolute 
                ${userMessage ?
                  "right-0 rotate-45 translate-x-1/2 text-gray-200 dark:text-neutral-800"
                  : "left-0 -translate-x-1/2 -rotate-45 text-gray-100 dark:text-neutral-700"
                } 
                ${message_location === "top" ? " top-0 -translate-y-1/2" : "hidden"
                } 
                `
              }>
              <SolidTriangle />
            </div>
            {
              message.content && (
                <div className='p-2 md:px-4  dark:text-white'>
                  <div className=" h-auto max-w-fit lg:w-xl xl:w-2xl md:text-base text-sm">
                    <FilterLinks content={message.content} />
                  </div>
                </div>
              )
            }

            {/* rendering Attachments */}

            {
              attachments.length > 0 && (
                <div className='p-2 md:p-4  dark:text-white'>
                  <div ref={containerRef} className={`flex flex-col gap-2  ${shouldScroll ? "overflow-x-auto" : ""}`}>
                    {
                      audioFiles.map((audio, index) => (
                        <AudioComponent key={index} fileName={audio.fileName} fileUrl={audio.fileUrl} />
                      ))
                    }
                    {
                      videoFiles.map((video, index) => (
                        <VideoComponent key={index} fileType={video.fileType} uploadedAt={video.uploadedAt} fileName={video.fileName} fileUrl={video.fileUrl} />
                      ))
                    }
                    {
                      imageFiles.map((image, index) => (
                        <ImageComponent key={index} uploadedAt={image.uploadedAt} fileName={image.fileName} fileType={image.fileType} fileUrl={image.fileUrl} />
                      ))
                    }
                    {
                      documentFiles.map((doc, index) => (
                        <DocumentComponent key={index} uploadedAt={doc.uploadedAt} fileName={doc.fileName} fileUrl={doc.fileUrl} fileType={doc.fileType} />
                      ))
                    }
                  </div>
                </div>
              )
            }
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default MessageComp
const AudioComponent = ({ fileUrl }: { fileUrl: string, fileName: string }) => {
  return (
    <div className='relative flex p-2 justify-between items-center rounded-lg '>
      <div className="w-full max-w-2xl px-3 py-2 rounded-xl bg-accent-foreground dark:accent shadow flex items-center gap-3">
        <audio
          controls
          src={fileUrl}
          className="h-8 w-48 dark:[&>::-webkit-media-controls-panel]:bg-transparent 
                   [&>::-webkit-media-controls-panel]:bg-neutral-900"
        />
      </div>
    </div>
  )
}
const ImageComponent = ({ fileName, fileType, fileUrl, uploadedAt }: { fileUrl: string, uploadedAt: Date, fileType: string, fileName: string }) => {
  const [dowloading, setdowloading] = useState<boolean>(false)
  return (
    <div className='relative max-w-70 md:max-w-full flex justify-between items-center'>
      <motion.div
        className={"relative overflow-hidden z-40 bg-white dark:bg-neutral-900 flex items-center justify-start h-fit md:h-24 p-2 md:p-4 md:pr-10 w-full mx-auto rounded-md shadow-sm"}
      >
        <div className='rounded-lg  '>
          <img src={fileUrl} alt={fileName} className='md:size-14 md:min-w-14 size-10 min-w-10 object-cover rounded' />
        </div>
        <div className='flex flex-col justify-between h-full w-full ml-1 md:ml-3 text-sm md:text-base'>
          <div className="flex justify-between w-full items-center gap-2 md:gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              layout
              className=" text-neutral-700 dark:text-neutral-300 truncate max-w-30 md:max-w-xs"
            >
              {fileName}
            </motion.p>
            <button
              onClick={() => handleDownload({ fileName, fileUrl, fileType, setdowloading })}
              className="rounded-lg px-2 py-1 w-fit shrink-0 text-sm text-neutral-600 dark:bg-neutral-800 dark:text-white shadow-input"
            >
              {dowloading ? (
                <>
                  <Loader2 className="animate-spin w-4 h-4" />
                </>
              ) : (
                <>
                  Download
                </>
              )}
            </button>
          </div>
          <div className="flex text-sm flex-row items-center md:items-center w-full md:mt-2 justify-between text-neutral-600 dark:text-neutral-400">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              layout
              className="px-1 py-0.5 rounded-md bg-gray-100 dark:bg-neutral-800"
            >
              {fileType}
            </motion.p>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} layout className='text-xs md:text-sm flex items-center gap-1'>
              <span className='sm:flex hidden'>uploadedAt</span>   {new Date(uploadedAt).toLocaleDateString()}
            </motion.p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
const VideoComponent = ({ fileName, fileType, fileUrl, uploadedAt }: { fileUrl: string, uploadedAt: Date, fileType: string, fileName: string }) => {
  const [dowloading, setdowloading] = useState<boolean>(false)
  return (
    <div className='relative flex justify-between items-center'>
      <motion.div
        className={"relative overflow-hidden z-40 bg-white dark:bg-neutral-900 flex items-center justify-start h-fit md:h-24 p-2 md:p-4 md:pr-10 w-full mx-auto rounded-md shadow-sm"}
      >
        <div className='rounded-lg  '>
          <img src={fileUrl} alt={fileName} className='md:size-14 md:min-w-14 size-10 min-w-10 object-cover rounded' />
        </div>
        <div className='flex flex-col justify-between h-full w-full ml-1 md:ml-3 text-sm md:text-base'>
          <div className="flex justify-between w-full items-center gap-2 md:gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              layout
              className=" text-neutral-700 dark:text-neutral-300 truncate md:max-w-35 max-w-xs"
            >
              {fileName}
            </motion.p>
            <button
              onClick={() => handleDownload({ fileName, fileUrl, fileType, setdowloading })}
              className="rounded-lg px-2 py-1 w-fit shrink-0 text-sm text-neutral-600 dark:bg-neutral-800 dark:text-white shadow-input"
            >
              {dowloading ? (
                <>
                  <Loader2 className="animate-spin w-4 h-4" />
                </>
              ) : (
                <>
                  Download
                </>
              )}
            </button>
          </div>
          <div className="flex text-sm flex-row items-center md:items-center w-full mt-2 justify-between text-neutral-600 dark:text-neutral-400">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              layout
              className="px-1 py-0.5 rounded-md bg-gray-100 dark:bg-neutral-800"
            >
              {fileType}
            </motion.p>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} layout className='text-xs md:text-sm flex items-center gap-1'>
              <span className='sm:flex hidden'>uploadedAt</span>   {new Date(uploadedAt).toLocaleDateString()}
            </motion.p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}



const DocumentComponent = ({ fileName, fileUrl, fileType , uploadedAt }: {
  fileUrl: string,
  fileName: string,
  fileType: string,
  uploadedAt: Date
}) => {
  const [dowloading, setdowloading] = useState<boolean>(false)
  return (
    <div className='relative flex justify-between items-center'>
      <motion.div
        className={"relative overflow-hidden z-40 bg-white dark:bg-neutral-900 flex items-center justify-start h-fit md:h-24 p-2 md:p-4 md:pr-10 w-full mx-auto rounded-md shadow-sm"}
      >
        <div className='rounded-lg  '>
          <img src={"/doc.svg"} alt={fileName} className='md:size-14 md:min-w-14 size-10 min-w-10 object-cover rounded' />
        </div>
        <div className='flex flex-col justify-between h-full w-full md:ml-3 text-sm md:text-base'>
          <div className="flex justify-between w-full items-center gap-2 md:gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              layout
              className=" text-neutral-700 text-sm md:text-base dark:text-neutral-300 truncate max-w-35 md:max-w-xs"
            >
              {fileName}
            </motion.p>
            <button
              onClick={() => handleDownload({ fileName, fileUrl, fileType, setdowloading })}
              className="rounded-lg px-2 py-1 w-fit shrink-0 text-sm text-neutral-600 dark:bg-neutral-800 dark:text-white shadow-input"
            >
              {dowloading ? (
                <>
                  <Loader2 className="animate-spin w-4 h-4" />
                </>
              ) : (
                <>
                  Download
                </>
              )}
            </button>
          </div>
          <div className="flex text-sm flex-row items-center md:items-center w-full mt-2 justify-between text-neutral-600 dark:text-neutral-400">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              layout
              className="px-1 py-0.5 truncate max-w-28 md:max-w-40 rounded-md bg-gray-100 dark:bg-neutral-800"
            >
              {fileType}
            </motion.p>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} layout className='text-xs md:text-sm flex items-center gap-1'>
              <span className='sm:flex hidden'>uploadedAt</span>   {new Date(uploadedAt).toLocaleDateString()}
            </motion.p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
export const Message = React.memo(MessageComp, (prevProps, nextProps) => {
  const isSameContent = prevProps.message.content === nextProps.message.content;
  const isSameAttachments = JSON.stringify(prevProps.message.attachments) === JSON.stringify(nextProps.message.attachments);
  return isSameContent && isSameAttachments;
});
"use client"
import React, { useEffect, useState } from 'react'
import { PlaceholdersAndVanishInput } from '@/components/ui/placeholder-and-vanish-input'
import { Cover } from '@/components/ui/cover';
import { toast } from 'sonner';
import { useGetBlogsQuery, useHandleVisitorMutation } from '@/state/Api/blog';
import { Iblog } from '@/lib/utils';
import { useSelector } from 'react-redux';
import { themeStatetype } from '@/state/Global';
import { X } from 'lucide-react';
import { LinkPreview } from '@/components/ui/link-preview';
import { format } from 'date-fns';
const searchPlaceholders = [
    "Search notes, tips, and tricks...",
    "Looking for study hacks?",
    "Type a subject or topic…",
    "Explore academic success stories",
    "Search by course, topic, or guide",
    "Find note-taking strategies",
    "Type here to discover insights",
    "How to organize your notes?",
];
const Blog = () => {
    const {
        data,
        error
    } = useGetBlogsQuery()
    console.log(error, data)
    const blogdata = data?.data.getBlogs || [];
    const userId = useSelector((state: { global: themeStatetype }) => state.global.user.id)
    // Optional till page is completed
    useEffect(() => {
        toast.info("🚧 This page is under construction");
    }, []);

    const [showData, setShowData] = useState<Iblog | null>(null);
    const [searchQuery, setSearchQuery] = useState("")
    const [handleVisitor] = useHandleVisitorMutation()

    const handleShowDetail = (data: Iblog) => {
        setShowData(data);
        handleVisitor({
            visitor: userId, blogId: data._id
        }).unwrap()
            .then((data) => {
                console.log(data)
            })
    }
    const handleClose = () => {
        setShowData(null)
    }
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value)
    }

    const submitQuery = () => {
        console.log(searchQuery)
        toast.info("this page is under construction")
    }

    return (
        <div>
            {/* Intro Section */}
            <div className='mt-20 flex flex-col items-center px-2 space-y-3 md:space-y-5 lg:space-y-8 max-w-2xl mx-auto text-center'>

                <span className='bg-accent text-accent-foreground p-2 rounded-full text-sm'>Blogs</span>
                <h1 className='text-xl md:text-2xl lg:text-5xl font-semibold '>Explore our <Cover>latest</Cover> news</h1>
                <p>
                    Discover insights, tools, and success stories from the Notes Mania community.
                    From productivity hacks to academic tips, we&apos;re here to help you thrive.
                </p>

            </div>

            {/* Search section */}
            <div className='md:mt-10 mt-5'>
                <PlaceholdersAndVanishInput
                    placeholders={searchPlaceholders}
                    onChange={handleChange}
                    onSubmit={submitQuery}
                />
            </div>

            {/* Blog Section */}
            <section className='w-full flex items-start p-4 md:p-10 gap-4'>
                <div className='w-full'>
                    <HeadingComponent text="Study smarter, not harder." size='lg' bold={true} />
                    <div className='w-full grid md:grid-cols-2 grid-cols-1 lg:grid-cols-3 gap-4 p-4'>
                        {
                            blogdata && blogdata.map((item, index) => {
                                return (
                                    <CardComponent handleShowDetail={handleShowDetail} data={item} key={index} />
                                )
                            })
                        }
                    </div>
                </div>
                <div className='w-100 hidden lg:flex'>
                    <HeadingComponent text='Feature' />
                </div>
            </section>
            <ShowDetails showData={showData} onClose={handleClose} />
        </div>
    )
}

export default Blog

type HeadingComponentProps = {
    text: string;
    size?: 'sm' | 'md' | 'lg';
    centered?: boolean;
    bold?: boolean;
};

const HeadingComponent = ({
    text,
    size = 'md',
    centered = false,
    bold = true,
}: HeadingComponentProps) => {

    const sizeClasses = {
        sm: 'text-base md:text-lg',
        md: 'text-lg md:text-xl lg:text-2xl',
        lg: 'text-2xl md:text-3xl lg:text-4xl',
    };

    return (
        <div className={`relative w-full flex flex-col justify-center my-6 ${centered ? 'items-center' : ''}`}>
            <div className="w-full border border-gray-200 dark:border-gray-700"></div>
            <div className={`absolute top-1/2 -translate-y-1/2 bg-white dark:bg-black px-3 py-1 ${centered ? 'left-1/2 -translate-x-1/2' : ''}`}>
                <span className={`${sizeClasses[size]} ${bold ? 'font-semibold' : 'font-normal'}`}>
                    {text}
                </span>
            </div>
        </div>
    );
};

const CardComponent = ({ data, handleShowDetail }: {
    data: Iblog,
    handleShowDetail: (data: Iblog) => void
}) => {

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
                    <div className='relative z-10 w-full flex items-center justify-end '>
                        <button
                            onClick={() => handleShowDetail(data)}
                            className='hover:-translate-y-1 cursor-pointer bg-white text-black text-sm p-2 rounded-lg'>
                            Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

const ShowDetails = ({ showData, onClose }: {
    showData: Iblog | null,
    onClose: () => void
}) => {
    console.log(showData)
    if (!showData) return null;
    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center overflow-y-auto p-3">
            <div className="relative bg-accent rounded-3xl w-fulllg:max-w-6xl max-h-[90vh] overflow-y-auto p-4 md:p-10 shadow-2xl">

                <div className='w-full fixed top-3 right-3 flex justify-end '>
                    <X onClick={onClose} />
                </div>
                <div className='flex md:flex-row flex-col gap-3'>
                    <div>
                        <img src={showData.coverImage.fileUrl} height={600} width={600} alt="coverImage" className='object-cover w-90 h-100 rounded-2xl' />
                    </div>
                    <div className='flex flex-col space-y-5'>
                        <div className="flex flex-row items-center space-x-2 z-10">
                            <img
                                height="100"
                                width="100"
                                alt="Avatar"
                                src={showData.creator.profileImageUrl ? data.creator.profileImageUrl : "/meeting4.jpg"}
                                className="h-10 w-10 rounded-full border-2 object-cover"
                            />
                            <div className="flex flex-col">
                                <p className="font-normal text-base relative z-10">
                                    {showData.creator.username}
                                </p>
                                <p className="text-sm text-gray-400">{showData.creator.email}</p>
                            </div>
                        </div>

                        <div className='space-y-2 mt-5'>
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
                            <p className='text-base md:text-lg lg:text-xl dark:text-gray-200 text-neutral-800'>{showData.content}</p>
                        </div>
                        {showData.externalLinks && showData.externalLinks?.length > 0 && (
                            <div>
                                <h2 className="text-xl font-semibold mb-2">Links</h2>
                                <ul className="space-y-2 list-disc list-inside">
                                    {showData?.externalLinks?.map((item, index) => (
                                        <li key={index}>
                                            <LinkPreview
                                                url={item.link}
                                                className="font-medium text-blue-500 hover:underline"
                                            >
                                                {item.linkTitle || item.link}
                                            </LinkPreview>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground w-full justify-end">
                            <span>👁️ {showData.visitors?.length || 0} views</span>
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

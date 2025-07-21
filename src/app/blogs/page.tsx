"use client"
import React, { useState } from 'react'
import { PlaceholdersAndVanishInput } from '@/components/ui/placeholder-and-vanish-input'
import { Cover } from '@/components/ui/cover';
import { useGetBlogsQuery, useHandleVisitorMutation } from '@/state/Api/blog';
import { Iblog } from '@/lib/utils';
import { useSelector } from 'react-redux';
import { themeStatetype } from '@/state/Global';
import HeadingComponent from '@/components/blog/heading';
import CardComponent from '@/components/blog/Card';
import ShowDetails from '@/components/blog/ShowDetail';
import FeatureCard from '@/components/blog/FeaturedCard';
import { CreateBlogDialog } from '@/components/blog/CreateBlog';
import { Skeleton } from '@/components/ui/skeleton';
import { useSearchParams } from 'next/navigation';
import { BlogPagination } from '@/components/blog/pagination';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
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
    const router = useRouter();
    const searchParams = useSearchParams();

    const page = parseInt(searchParams.get("page") || "1", 10);
    const query = searchParams.get("query")?.toString() || "";

    const userId = useSelector((state: { global: themeStatetype }) => state.global.user.id)

    const [showData, setShowData] = useState<Iblog | null>(null);
    const [searchQuery, setSearchQuery] = useState("")
    
    const [handleVisitor] = useHandleVisitorMutation()
    const {
        data,
        isLoading,
        isFetching,
    } = useGetBlogsQuery({ page,query})

    const blogdata = data?.data?.getBlogs?.blogs || [];
    const topVisited = data?.data?.getBlogs?.topVisited || [];
    const topViewed = data?.data?.getBlogs?.topViewed || [];
    const totalPages = data?.data?.getBlogs?.totalPages || 1;
    const currentPage = data?.data?.getBlogs?.currentPage || 1;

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
        if (searchQuery.trim() == "") {
            toast.info("the seach query is empty!")
            return;
        }

        router.push(`?query=${encodeURIComponent(searchQuery)}`);
    }

    const removeQueryParam = () => {
        const params = new URLSearchParams(searchParams.toString());
        params.delete('query');

        router.push(`?${params.toString()}`);
    };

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
                {query && query.length > 0 && (
                    <div className="text-center mt-4">
                        <button
                            onClick={() => {
                                setSearchQuery("");
                                removeQueryParam();
                            }}
                        >
                            <div className="shadow-[inset_0_0_0_2px_#616467] text-black text-sm px-5 py-2 rounded-full tracking-widest uppercase font-bold bg-transparent hover:bg-[#616467] hover:text-white dark:text-neutral-200 transition duration-200">
                                Clear Search
                            </div>
                        </button>
                    </div>
                )}
            </div>
            <div className='w-full flex items-center justify-center mt-4'>
                <CreateBlogDialog />
            </div>
            {/* Blog Section */}
            <section className='w-full flex items-start p-4 md:p-8 gap-4'>
                <div className='w-full'>
                    <HeadingComponent text="Study smarter, not harder." size='lg' bold={true} />
                    <div className='w-full grid md:grid-cols-2 place-items-center grid-cols-1 lg:grid-cols-3 gap-4 p-4'>
                        {
                            isLoading || isFetching ?
                                Array.from({ length: 6 }).map((_, index) => {
                                    return <LoadingCard key={index} />
                                })
                                :
                                blogdata && blogdata.map((item, index) => {
                                    return (
                                        <CardComponent handleShowDetail={handleShowDetail} data={item} key={index} />
                                    )
                                })

                        }
                    </div>
                </div>
                <div className='w-100 hidden gap-3 lg:flex flex-col'>
                    <HeadingComponent text='Most Visited' size="md" />
                    <div className='flex flex-col gap-2 p-2'>
                        {
                            isLoading || isFetching ?
                                Array.from({ length: 3 }).map((_, index) => {
                                    return <LoadingFeatureCard key={index} />
                                })
                                :
                                topVisited.length && topVisited.map((item, index) => {
                                    return <FeatureCard handleShowDetail={handleShowDetail} data={item} key={index} />
                                })
                        }
                    </div>
                    <HeadingComponent text='Most Viewed' size="md" />
                    <div className='flex flex-col gap-2 p-2'>
                        {
                            isFetching ?
                                Array.from({ length: 3 }).map((_, index) => {
                                    return <LoadingFeatureCard key={index} />
                                })
                                :
                                topViewed.length && topViewed.map((item, index) => {
                                    return <FeatureCard handleShowDetail={handleShowDetail} data={item} key={index} />
                                })
                        }
                    </div>
                </div>
            </section>
            <BlogPagination totalPages={totalPages} currentPage={currentPage} />
            <ShowDetails showData={showData} onClose={handleClose} />
        </div>
    )
}

export default Blog


const LoadingCard = () => {
    return (
        <div className="max-w-xs w-full">
            <div
                className={` h-110 rounded-md bg-accent/40 max-w-xs flex  flex-col justify-between p-4`}
            >
                <div className="flex flex-row items-center space-x-2 ">
                    <Skeleton
                        className="h-10 w-10 rounded-full"
                    />
                    <div className="flex flex-col gap-1">
                        <Skeleton className="h-5 w-30" />
                        <Skeleton className="h-4 w-40" />
                    </div>
                </div>

                <div className='flex flex-col space-y-2'>
                    <div className='w-full flex gap-1'>
                        <Skeleton className='w-20 h-10 rounded ' />
                        <Skeleton className='w-20 h-10 rounded ' />
                        <Skeleton className='w-20 h-10 rounded ' />
                    </div>
                    <Skeleton className='w-full h-10 rounded ' />
                    <Skeleton className='w-full h-30 rounded ' />
                </div>
            </div>
        </div>
    )
}

const LoadingFeatureCard = () => {
    return (
        <div className='flex gap-3 items-center px-2'>
            <Skeleton className='size-32 min-w-32 rounded-3xl' />
            <div className='flex flex-col space-y-3 py-2'>
                <Skeleton className='h-5 w-35' />
                <Skeleton className='h-20 w-35 ' />
            </div>
        </div>
    )
}
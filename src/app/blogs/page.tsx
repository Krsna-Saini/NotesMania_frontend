"use client"
import React, { useEffect, useState } from 'react'
import { PlaceholdersAndVanishInput } from '@/components/ui/placeholder-and-vanish-input'
import { Cover } from '@/components/ui/cover';
import { toast } from 'sonner';

const searchPlaceholders = [
    "Search notes, tips, and tricks...",
    "Looking for study hacks?",
    "Type a subject or topic…",
    "Explore academic success stories",
    "Search by course, topic, or guide",
    "Find note-taking strategies",
    "Need help with exam prep?",
    "Search for productivity tips",
    "Explore student journeys",
    "Type here to discover insights",
    "How to organize your notes?",
];

const Blog = () => {

    // Optional till page is completed
    useEffect(() => {
            toast.info("🚧 This page is under construction");
    }, []);

    const [searchQuery, setSearchQuery] = useState("")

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
            <section className='w-full grid md:grid-cols-[3fr_1fr] grid-cols-1  p-4 md:p-10 gap-4'>
                <div className='w-full'>
                    <HeadingComponent text="Study smarter, not harder." size='lg' bold={true} />
                </div>
                <div className='w-full'>
                    <HeadingComponent text='Feature' />
                </div>
            </section>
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

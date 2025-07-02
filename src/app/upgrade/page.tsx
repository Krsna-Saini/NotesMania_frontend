"use client"
import { CheckCircle, Plus } from 'lucide-react';
import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion';
import { NavbarButton } from '@/components/ui/resizable-navbar';
import { toast } from 'sonner';
const Page = () => {
    const [planDuration, setPlanDuration] = useState<"month" | "year">("month");
    const func = () =>
        toast("Feature not available", {
            description:( 
                <span className="text-neutral-800 dark:text-neutral-200">
                Payment system is not implemented yet. Coming soon!
                </span>
            ),
            action: {
                label: "Okay",
                onClick: () => console.log("User acknowledged"),
            },
        })
    const PlanData = [
        {
            heading: "Student",
            subHeading: "Great for individual learners getting started",
            MonthlyPricing: "₹49/mo",
            YearlyPricing: "₹499/yr",
            Services: [
                "Upload & download notes",
                "Access to public community notes",
                "Join up to 3 study groups",
                "Basic search and categorization",
                "1 GB storage",
                "Access to AI note summarization (20 uses/mo)"
            ],
            funcHeading: "Get Started"
        },
        {
            heading: "Pro Learner",
            subHeading: "Ideal for power users and active collaborators",
            MonthlyPricing: "₹99/mo",
            YearlyPricing: "₹999/yr",
            Services: [
                "Unlimited uploads and group joins",
                "Create & manage study groups",
                "Advanced tag-based & semantic search",
                "Deadline reminders & calendar integration",
                "5 GB storage",
                "AI summarization + topic extraction (200 uses/mo)",
                "AI-generated quiz questions from notes"
            ],
            funcHeading: "Get Started"
        },
        {
            heading: "Campus",
            subHeading: "Best for colleges, clubs & academic teams",
            MonthlyPricing: "Contact Us",
            YearlyPricing: "Contact Us",
            Services: [
                "Unlimited everything for all members",
                "Team-based note and task management",
                "Custom domain & campus-wide branding",
                "Admin dashboard with usage analytics",
                "Priority onboarding & support",
                "Unlimited AI features for all users",
                "Private AI chat for group discussions"
            ],
            funcHeading: "Contact Us"
        }
    ];

    return (
        <div className='w-screen overflow-x-hidden mt-20 mx-auto px-4 md:px-10 lg:px-20'>
            <div className='p-4 md:p-8 lg:p-18 border rounded-lg border-gray-500'>
                <div className='w-full  border-gray-500 border relative dark:text-white'>
                    <Plus className='absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2' />
                    <Plus className='absolute top-0 right-0 translate-x-1/2 -translate-y-1/2' />
                    <Plus className='absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2' />
                    <Plus className='absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2' />
                    <div className='w-full flex flex-col items-center p-4 md:p-10 lg:py-20 text-center border-b border-gray-500'>
                        <strong className='text-2xl md:text-3xl lg:text-5xl my-2 md:my-4 lg:my-6'>Choose the plan that suits your needs</strong>
                        <p className='text-base md:text-xl text-gray-400'>Pick a plan that suits your need and get started instantly.</p>

                        <div className='w-40 flex overflow-hidden relative items-center rounded-full p-2 my-3 md:my-6 lg:my-8 bg-accent'>
                            <button
                                onClick={() => {
                                    setPlanDuration("month")
                                }}
                                className='w-1/2 z-30'
                            >
                                monthly
                            </button>
                            <button
                                onClick={() => {
                                    setPlanDuration("year")
                                }}
                                className='w-1/2 z-30'
                            >
                                yearly
                            </button>
                            <motion.div
                                animate={{
                                    left: planDuration === "month" ? "0%" : "50%",
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 30,
                                }}
                                className='absolute w-1/2 h-full bg-blue-400 z-0'
                            />
                        </div>
                    </div>

                    <div className='flex w-full flex-wrap lg:flex-nowrap'>
                        {
                            PlanData.map((item, index) => {
                                return <PriceAndInfoCard key={index} func={func} heading={item.heading} subHeading={item.subHeading} MonthlyPricing={item.MonthlyPricing} YearlyPricing={item.YearlyPricing} planDuration={planDuration} Services={item.Services} funcHeading={item.funcHeading} />
                            })
                        }
                    </div>
                    <div className='w-full p-4'>
                        <BottomComponent />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Page;

interface PriceAndInfoCardArgs {
    heading: string;
    subHeading: string;
    MonthlyPricing: string;
    YearlyPricing: string;
    planDuration: "month" | "year";
    Services: Array<string>;
    func?: () => void;
    funcHeading: string;
}
const PriceAndInfoCard = ({
    heading,
    subHeading,
    MonthlyPricing,
    YearlyPricing,
    planDuration,
    Services,
    func,
    funcHeading
}: PriceAndInfoCardArgs) => {
    return (
        <div className='lg:w-1/3 hover:bg-accent/50 max-w-fit mx-auto w-full flex flex-col justify-between p-4 md:p-8 '>
            <div>
                <h1 className='font-bold py-4'>{heading}</h1>
                <AnimatePresence mode="wait">
                    <motion.strong
                        key={planDuration}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3 }}
                        className=' text-3xl md:text-5xl py-4 inline-block'
                    >
                        {planDuration === "month" ? MonthlyPricing : YearlyPricing}
                    </motion.strong>
                </AnimatePresence>
                <p className='py-5 text-sm'>{subHeading}</p>
                <div className='space-y-2 my-8 md:space-y-4 text-gray-700 dark:text-gray-400 text-sm'>
                    {
                        Services.map((service, index) => {
                            return (
                                <div key={index} className='flex gap-2 md:gap-3'>
                                    <CheckCircle size={18} className='translate-y-1 min-w-6' />
                                    <span className='text-sm md:text-base '>{service}</span>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
            <NavbarButton
                onClick={func}
            >
                {funcHeading}
            </NavbarButton>
        </div>
    )
}
const BottomComponent = () => {
    const func = () =>
        toast("Feature not available", {
            description:( 
                <span className="text-neutral-800 dark:text-neutral-200">
                Contact system is not implemented yet. Coming soon!
                </span>
            ),
            action: {
                label: "Okay",
                onClick: () => console.log("User acknowledged"),
            },
        })
    return (
        <section className="relative z-20 mx-auto my-20 grid w-full max-w-7xl grid-cols-1 justify-start bg-gradient-to-br from-gray-100 to-white md:my-40 md:grid-cols-3 dark:from-neutral-900 dark:to-neutral-950">
            {/* Top horizontal line */}
            <div
                className="absolute left-[calc(var(--offset)/2*-1)] h-[var(--height)] w-[calc(100%+var(--offset))] bg-[linear-gradient(to_right,var(--color),var(--color)_50%,transparent_0,transparent)] [background-size:var(--width)_var(--height)] [mask:linear-gradient(to_left,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_right,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)] [mask-composite:exclude] z-30 dark:bg-[linear-gradient(to_right,var(--color-dark),var(--color-dark)_50%,transparent_0,transparent)] top-0"
                style={{
                    '--background': '#ffffff',
                    '--color': 'rgba(0, 0, 0, 0.2)',
                    '--height': '1px',
                    '--width': '5px',
                    '--fade-stop': '90%',
                    '--offset': '200px',
                    '--color-dark': 'rgba(255, 255, 255, 0.2)',
                    maskComposite: 'exclude',
                } as React.CSSProperties}
            />

            {/* Bottom horizontal line */}
            <div
                className="absolute left-[calc(var(--offset)/2*-1)] h-[var(--height)] w-[calc(100%+var(--offset))] bg-[linear-gradient(to_right,var(--color),var(--color)_50%,transparent_0,transparent)] [background-size:var(--width)_var(--height)] [mask:linear-gradient(to_left,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_right,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)] [mask-composite:exclude] z-30 dark:bg-[linear-gradient(to_right,var(--color-dark),var(--color-dark)_50%,transparent_0,transparent)] bottom-0"
                style={{
                    '--background': '#ffffff',
                    '--color': 'rgba(0, 0, 0, 0.2)',
                    '--height': '1px',
                    '--width': '5px',
                    '--fade-stop': '90%',
                    '--offset': '200px',
                    '--color-dark': 'rgba(255, 255, 255, 0.2)',
                    maskComposite: 'exclude',
                } as React.CSSProperties}
            />

            {/* Left vertical line */}
            <div
                className="absolute top-[calc(var(--offset)/2*-1)] h-[calc(100%+var(--offset))] w-[var(--width)] bg-[linear-gradient(to_bottom,var(--color),var(--color)_50%,transparent_0,transparent)] [background-size:var(--width)_var(--height)] [mask:linear-gradient(to_top,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_bottom,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)] [mask-composite:exclude] z-30 dark:bg-[linear-gradient(to_bottom,var(--color-dark),var(--color-dark)_50%,transparent_0,transparent)] left-0"
                style={{
                    '--background': '#ffffff',
                    '--color': 'rgba(0, 0, 0, 0.2)',
                    '--height': '5px',
                    '--width': '1px',
                    '--fade-stop': '90%',
                    '--offset': '80px',
                    '--color-dark': 'rgba(255, 255, 255, 0.2)',
                    maskComposite: 'exclude',
                } as React.CSSProperties}
            />

            {/* Right vertical line */}
            <div
                className="absolute top-[calc(var(--offset)/2*-1)] h-[calc(100%+var(--offset))] w-[var(--width)] bg-[linear-gradient(to_bottom,var(--color),var(--color)_50%,transparent_0,transparent)] [background-size:var(--width)_var(--height)] [mask:linear-gradient(to_top,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_bottom,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)] [mask-composite:exclude] z-30 dark:bg-[linear-gradient(to_bottom,var(--color-dark),var(--color-dark)_50%,transparent_0,transparent)] right-0 left-auto"
                style={{
                    '--background': '#ffffff',
                    '--color': 'rgba(0, 0, 0, 0.2)',
                    '--height': '5px',
                    '--width': '1px',
                    '--fade-stop': '90%',
                    '--offset': '80px',
                    '--color-dark': 'rgba(255, 255, 255, 0.2)',
                    maskComposite: 'exclude',
                } as React.CSSProperties}
            />

            {/* Left content block */}
            <div className="p-8 md:col-span-2 md:p-14">
                <h2 className="text-left text-xl font-medium tracking-tight text-neutral-500 md:text-3xl dark:text-neutral-200">
                    Supercharge your studies with
                    <span className="font-bold text-black dark:text-white"> NotesMania</span>
                </h2>
                <p className="mt-4 text-base text-neutral-700 dark:text-neutral-200">
                    AI-powered tools for note organization, assignment tracking, smart search, and collaborative groups — built for students and campus communities.
                </p>
                <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-4">
                    <button
                        onClick={func}
                        className="bg-slate-900 dark:bg-white dark:text-black no-underline flex space-x-2 group cursor-pointer relative hover:shadow-2xl transition duration-200 shadow-zinc-900 p-px font-semibold text-white px-4 py-2 h-14 w-full items-center justify-center rounded-2xl text-center text-sm sm:w-52"
                    >
                        Talk to Us
                    </button>
                    <button 
                        onClick={func}
                        className="flex h-14 w-full items-center justify-center rounded-2xl border border-transparent bg-white text-sm text-black shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] transition duration-200 hover:shadow-lg sm:w-52 dark:border-neutral-600 dark:bg-black dark:text-white"
                    >
                        Request Campus Access
                    </button>
                </div>
            </div>

            {/* Right testimonial block */}
            <div className="border-t border-dashed p-8 md:border-t-0 md:border-l md:p-14">
                <div className="text-base text-neutral-700 dark:text-neutral-200">
                    NotesMania completely changed how we collaborate on notes and assignments. The AI-powered summarizer is a lifesaver during exams, and our whole group uses it daily!
                </div>
                <div className="mt-4 flex flex-col items-start gap-1 text-sm">
                    <p className="font-bold text-neutral-800 dark:text-neutral-200">Aditi Mehra</p>
                    <p className="text-neutral-500 dark:text-neutral-400">Student Rep, IIT BHU</p>
                </div>
            </div>
        </section>
    )
}
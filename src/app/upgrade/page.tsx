"use client"
import { Plus } from 'lucide-react';
import React, { useState } from 'react'
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import PriceAndInfoCard from '@/components/Upgrade/planInfoCard';
import BottomComponent from '@/components/Upgrade/bottomSection';

const Page = () => {

    const [planDuration, setPlanDuration] = useState<"month" | "year">("month");

    // optional function 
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
            actionLabel: "Get Started"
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
            actionLabel: "Get Started"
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
            actionLabel: "Contact Us"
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

                    {/* Top Menu */}
                    <section className='w-full flex flex-col items-center p-4 md:p-10 lg:py-20 text-center border-b border-gray-500'>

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
                    </section>
                    

                    {/* Rendering Plan Cards */}
                    <div className='flex w-full flex-wrap lg:flex-nowrap'>
                        {
                            PlanData.map((item, index) => {
                                return <PriceAndInfoCard key={index} func={func} heading={item.heading} subHeading={item.subHeading} MonthlyPricing={item.MonthlyPricing} YearlyPricing={item.YearlyPricing} planDuration={planDuration} Services={item.Services} actionLabel={item.actionLabel} />
                            })
                        }
                    </div>

                    {/* bottom section*/}
                    <div className='w-full p-4'>
                        <BottomComponent />
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Page;

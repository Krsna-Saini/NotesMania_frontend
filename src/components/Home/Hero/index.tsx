import React from 'react'
import { useSelector } from 'react-redux'
import { themeStatetype } from '@/state/Global'
import { useRouter } from 'next/navigation'
import { ArrowRight, SparklesIcon } from 'lucide-react'
import { Cover } from '@/components/ui/cover'
import Image from 'next/image'
const Hero = () => {
    const router = useRouter()
    const IsAuthenticated = useSelector((state: { global: themeStatetype }) => state.global.isAuthenticated)
    return (
        <div className='w-full mt-20'>
            <div className='flex flex-col items-center relative'>

                <div className='flex items-center p-2 px-4 gap-3 text-pink-200 rounded-full bg-gradient-to-r from-pink-500 to-pink-600 dark:from-pink-600 dark:to-pink-700 border-2 border-pink-400'>
                    <SparklesIcon />
                    <span>Your AI study Assistant</span>
                </div>
                <h1 className="text-2xl md:text-4xl lg:text-6xl font-semibold max-w-7xl mx-auto text-center mt-6 relative z-20 py-2 bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 via-neutral-700 to-neutral-700 dark:from-neutral-800 dark:via-white dark:to-white">
                    <p className='py-3'>Simplify Your Learning with</p>
                    <Cover>AI-Powered</Cover>Organization
                </h1>
                <div className=" max-w-2xl md:text-xl text-base mx-auto z-10 text-center mt-6 dark:text-gray-300 to-neutral-700">
                    <p>Effortlessly manage notes, assignments, and resources with our intelligent academic assistant.</p>
                </div>
                <div>
                    <button
                        onClick={() => {
                            if (!IsAuthenticated) router.push("/auth/signup")
                        }}
                        className=' cursor-pointer flex text-center p-3 rounded-full mt-5'
                    >
                        <Cover button={true} className='flex text-white'>Get Started free<ArrowRight /></Cover>
                    </button>
                </div>

                <div className=' sm:mt-40 mt-20 text-center'>
                    <p className='text-2xl font-semibold  md:text-4xl lg:text-6xl bg-clip-text text-transparent p-2 bg-gradient-to-r from-pink-400 to-purple-400'>Leading software</p>
                    <p className='text-xl font-semibold md:text-3xl lg:text-5xl'>for smart and hardworking fellas</p> 
                </div>
                <div className='w-full relative h-fit scale-95 md:scale-[0.85] my-10  md:flex'>
                    <Image src="/heroSection.png" height={2000} width={2000} alt='demo image' className='h-full rounded-4xl object-cover saturate-150 contrast-125  shadow-lg [box-shadow:0_0_80px_20px_rgba(260,260,260,0.85)] dark:[box-shadow:0_0_80px_20px_rgba(60,60,60,0.85)]' />
                    <div className='absolute  rounded-4xl bottom-0 w-full h-30 md:h-[30rem] z-50 bg-gradient-to-t from-neutral-300/90 to-white/1 dark:from-neutral-800/90  dark:to-black/10'></div>
                </div>
            </div>
        </div>
    )
}

export default Hero

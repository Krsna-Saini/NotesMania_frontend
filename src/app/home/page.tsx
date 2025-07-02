// 'use client' directive enables client-side interactivity
'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import Image from 'next/image'

// Components
import HomeCard from '@/components/Home/HomeCard/Index'
import { Brain } from 'lucide-react'
import { SparklesCore } from '@/components/ui/sparkel'
import { useSelector } from 'react-redux'
// Constants
import { homeCardData } from '@/lib/utils'
import { themeStatetype } from '@/state/Global'

const Home = () => {
  const router = useRouter()
  const IsAuthenticated = useSelector((state: { global: themeStatetype }) => state.global.isAuthenticated)
  return (
    <div>
      {/* Hero Section */}
      <div className='w-full overflow-hidden'>
        <div className="h-[20rem] md:h-[40rem] sticky top-20 hidden md:flex w-full bg-white dark:bg-black flex-col items-center justify-center overflow-hidden rounded-md">
          {/* Heading */}
          <h1 className="md:text-7xl text-3xl lg:text-9xl font-bold text-center text-black dark:text-white relative z-20">
            NotesMania
          </h1>

          {/* Animated Sparkles with Gradient Lines */}
          <div className="w-[70rem] h-40 relative invert dark:invert-0">
            {/* Decorative Gradients */}
            <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
            <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
            <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
            <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />

            {/* Sparkles */}
            <SparklesCore
              background="transparent"
              minSize={0.4}
              maxSize={1}
              particleDensity={1200}
              className="w-full h-full"
              particleColor="#FFFFFF"
            />

            {/* Masking for soft edges */}
            <div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"></div>
          </div>

          {/* CTA Button */}
          <button
            onClick={() => {
                if (!IsAuthenticated) router.push("/auth/signup")
              }}
            className="relative mt-2 inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
          >
            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
            <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-slate-950 px-5 py-2 text font-medium text-white backdrop-blur-3xl">
              Get Started
            </span>
          </button>
        </div>

        {/* Mobile Version Intro */}
        <div className='md:hidden flex relative w-full overflow-hidden'>
          <div className='mb-30'>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className='ml-3 mt-24 w-full'
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className='mt-8'
              >
                <strong className='font-semibold text-xl leading-8'>
                  Share, Learn, Collaborate, Succeed – Your Ultimate Hub for
                  <span className='text-[#9237e1] bg-[#e2c2ff] px-2'> Academic Collaboration</span>
                </strong>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className='mt-4'
              >
                <strong className='font-semibold text-xl'>
                  We help students share notes, academic details, and AI-powered insights
                </strong>
                <Brain className='size-6 text-[#ea45bb] inline-flex' />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Informational Cards */}
      <div className='w-full md:mt-20 p-2 dark:bg-neutral-900 shadow-md shadow-[#dd2bab] rounded-lg'>
        {/* AI Insights */}
        <div className='flex flex-col-reverse md:flex-row items-center justify-between'>
          <div className='mx-4 text-center md:text-start'>
            <strong className='text-4xl dark:text-white'>AI Powered </strong>
            <strong className='text-4xl text-[#ea45bb]'>Insights </strong>
            <strong className='text-4xl dark:text-white'>for Students</strong>
            <div className='mt-4'>
              <strong className='text-xl dark:text-white'>We provide AI-powered insights to help students learn and succeed</strong>
            </div>
          </div>
          <Image src={'/AIimage.jpg'} width={1000} height={1350} className='rounded-lg w-[500px] h-[330px] object-cover' alt="cardImage" />
        </div>
      </div>

      {/* Study Materials */}
      <div className='w-full p-2 dark:bg-neutral-900 mt-3 shadow-md shadow-[#dd2bab] rounded-lg'>
        <div className='flex flex-col-reverse md:flex-row-reverse items-center justify-between'>
          <div className='mx-4 text-center md:text-start'>
            <strong className='text-4xl dark:text-white'>Study </strong>
            <strong className='text-4xl text-[#ea45bb]'>Materials </strong>
            <strong className='text-4xl dark:text-white'>for Students</strong>
            <div className='mt-4'>
              <strong className='text-xl dark:text-white'>We provide curated content to enhance academic performance</strong>
            </div>
          </div>
          <Image src={'/latopstudding.jpg'} width={1420} height={1250} className='md:w-[500px] h-[330px] rounded-lg object-cover' alt="cardImage" />
        </div>
      </div>

      {/* Notes Sharing */}
      <div className='w-full p-2 mt-3 dark:bg-neutral-900 shadow-md shadow-[#dd2bab] rounded-lg'>
        <div className='flex flex-col-reverse md:flex-row items-center justify-between'>
          <div className='mx-4 mt-4 md:mt-0 text-center md:text-start'>
            <strong className='text-4xl dark:text-white'>Notes </strong>
            <strong className='text-4xl text-[#ea45bb]'>Sharing </strong>
            <strong className='text-4xl dark:text-white'>for Students</strong>
            <div className='mt-4'>
              <strong className='text-xl dark:text-white'>Share your notes and collaborate effectively with peers</strong>
            </div>
          </div>
          <Image src={'/books.jpg'} width={1000} height={1350} className='rounded-lg w-[500px] h-[330px] object-cover' alt="cardImage" />
        </div>
      </div>

      {/* Heading */}
      <div className='w-full mt-60 flex flex-col text-center'>
        <strong className='text-[#9237e1]'>The benefits of studying online in one of our study groups</strong>
        <strong className='font-bold text-3xl md:text-5xl text-[#ea45bb]'>&quot;Just&quot; a study room? Think again!</strong>
      </div>

      {/* Home Feature Cards */}
      <div className='grid grid-cols-1 space-y-2 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-8'>
        {homeCardData.map((data, index) => (
          <HomeCard key={index} image={data.image} title={data.title} description={data.description} />
        ))}
      </div>

      {/* Final CTA */}
      <div className='flex md:flex-row flex-col items-center justify-around mt-50 mx-4 mb-32'>
        <div className='flex flex-col items-center justify-center'>
          <strong className='text-4xl text-[#ea45bb] dark:text-white'>Get Started</strong>
          <strong className='text-4xl dark:text-white'>with us today</strong>
          <div className='mt-4 max-w-[350px] text-center'>
            <strong className='text-sm dark:text-white'>
              Join our platform to access rich academic resources, collaborate with peers, and unlock AI-powered learning tools.
            </strong>
          </div>
          <div className='flex mt-8 gap-4'>
            <button
              onClick={() => {
                if (!IsAuthenticated) router.push("/auth/signup")
              }}
              className='bg-orange-600 cursor-pointer p-2 rounded-2xl text-white font-semibold'
            >
              Create your Own Account
            </button>
          </div>
        </div>

        {/* Video preview */}
        <div className='hidden md:flex'>
          <video
            src="/studingVideo.mp4"
            width={550}
            height={600}
            preload='true'
            loop
            autoPlay
            muted
            className='rounded-lg'
          ></video>
        </div>
      </div>
    </div>
  )
}

export default Home

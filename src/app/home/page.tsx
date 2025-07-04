// 'use client' directive enables client-side interactivity
'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

// Components
import HomeCard from '@/components/Home/HomeCard/Index'
import { useSelector } from 'react-redux'
// Constants
import { homeCardData } from '@/lib/utils'
import { themeStatetype } from '@/state/Global'
import Hero from '@/components/Home/Hero'
import Feature from '@/components/Home/Feature'

const Home = () => {
  const router = useRouter()
  const IsAuthenticated = useSelector((state: { global: themeStatetype }) => state.global.isAuthenticated)
  return (
    <div>
      {/* Hero Section */}
      <Hero/>

      {/* Feature Section */}
      <Feature/>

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

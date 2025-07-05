// 'use client' directive enables client-side interactivity
'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { useSelector } from 'react-redux'
import { themeStatetype } from '@/state/Global'
import Hero from '@/components/Home/Hero'
import Feature from '@/components/Home/Feature'
import AnimatedTestimonials from '@/components/Home/Testimonials'
import { FAQSection } from '@/components/Home/FAQ'
import Footer from '@/components/Home/Footer'
import { toast } from 'sonner'

const Home = () => {
  const router = useRouter()
  const IsAuthenticated = useSelector((state: { global: themeStatetype }) => state.global.isAuthenticated)
  const TryNow = () => {
    if (!IsAuthenticated) router.push("/auth/signup")
    else toast.info("You are already logged in.")
  }
  return (
    <div className='max-w-screen overflow-x-hidden'>
      {/* Hero Section */}
      <Hero func={TryNow} />

      <Seperator />

      {/* Feature Section */}
      <Feature func={TryNow} />

      <Seperator />

      {/* Testimonials */}
      <AnimatedTestimonials />

      <Seperator />

      {/* FAQ section */}
      <FAQSection />

      <Footer />

    </div>
  )
}

export default Home


const Seperator = () => {
  return (
    <div className='relative w-full flex items-center justify-center py-10 mt-10'>
      <div className="absolute  top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-full blur-sm" />
      <div className="absolute  top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-full" />
      <div className="absolute  top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-3/4 blur-sm" />
      <div className="absolute  top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-3/4" />
    </div>
  )
}
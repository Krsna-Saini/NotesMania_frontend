import React from 'react'
import { Cover } from '@/components/ui/cover'
import LightningPinkSVG from '@/components/Icons/lightning'
import FeatureCard from '../FeatureCard/Index'
import { useIsMobile } from '@/hooks/use-mobile'
const Feature = ({ func }: {
  func: () => void
}) => {
  const isMobile = useIsMobile()
  const FeatureData = [
    {
      image: "/ai.jpg",
      title: "AI Powered Insights",
      description: "Unlock smarter studying with our built-in AI. Get instant explanations, answer tough questions, and generate content on the fly, available 24/7.",
      link: "/chat"
    },
    {
      image: "/doc.jpg",
      title: "Document Manager",
      description: "Upload, organize, and access your notes, assignments, PDFs, and study materials — all in one secured and well structured place.",
      link: "/docs"
    },
    {
      image: "/search.jpg",
      title: "Global Search",
      description: "Find anything, instantly. Search across all your notes, documents, and chats from one unified interface — lightning fast and always accurate.",
      link: "/global-search"
    }
  ]
  const upliftClasses = [
    "-translate-y-0",
    "-translate-y-16",
    "-translate-y-32",
  ];

  return (
    <div className='lg:mt-30 md:mt-15 mt-10 '>
      {/* top Left Section */}
      <div className='pl-2 md:pl-6'>

        <div className='flex items-center w-fit px-4 gap-2 rounded-full py-2 border border-gray-400'>
          <LightningPinkSVG className='size-5 text-pink-500' />
          <span>Explore Features</span>
        </div>
        <div className='py-6 max-w-2xl'>
          <h1 className='text-xl md:text-2xl lg:text-4xl font-semibold'>Empower your learning:</h1>
          <h1 className='text-xl md:text-2xl lg:text-4xl font-semibold py-1'>explore <Cover>all-in-one</Cover> note platform.</h1>
          <p className='mb-5'>
            The ultimate academic companion. Capture, organize,
            and share your notes with simplicity and smart collaboration.
          </p>
          <button onClick={func} className='cursor-pointer'>
            <Cover button={true} className='text-white'>Try for Free</Cover>
          </button>
        </div>
      </div>

      {/* Feature Cards */}
      <div className='grid  grid-cols-1 space-y-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 p-3 md:p-10'>
        {FeatureData.map((data, index) => {
          const upliftClass = upliftClasses[index]
          return (
            <FeatureCard
              key={index}
              signUpFunc={func}
              image={data.image}
              href={data.link}
              title={data.title}
              description={data.description}
              className={` ${!isMobile && upliftClass}`}
            />
          );
        })}
      </div>
    </div>
  )
}

export default Feature
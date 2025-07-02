import React from 'react'
import Image from 'next/image'
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  File,
  ImageIcon,
  LinkIcon,
  MonitorPlay,
} from 'lucide-react'
import { useSelector } from 'react-redux'
import { themeStatetype } from '@/state/Global'
import { useRouter } from 'next/navigation'
/**
 * FileSidebar Component
 * A collapsible sidebar that displays user profile and categorized shared content
 */
const FileSidebar = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
}) => {

  const router=useRouter()

  const userData = useSelector(
    (state: { global: themeStatetype }) => state.global.user
  )

  return (
    <div className='relative z-[100]'>
      {/* Sidebar Container */}
      <div
        className={`${
          isOpen ? 'w-[300px]' : 'px-0 w-0 lg:w-[65px]'
        } absolute lg:relative transition-all flex flex-col overflow-x-hidden right-0 duration-500 h-[100vh] overflow-auto pb-3 bg-white dark:bg-neutral-900 z-40`}
      >
        <div className='h-full flex flex-col justify-between'>
          {/* Top Section: Header + Profile + File Categories */}
          <div className='flex flex-col justify-between'>
            {/* Header */}
            <div className='flex bg-white dark:bg-neutral-900 z-50 mx-3 border-b-2 border-gray-300 py-3 gap-4 items-center'>
              <button
                className='p-2 bg-gray-300 rounded-lg cursor-pointer'
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? <ChevronRight /> : <ChevronLeft />}
              </button>
              <strong className='text-2xl font-semibold'>Files</strong>
            </div>

            {/* User Profile Section */}
            <div className='relative w-full'>
              <div className='w-full flex flex-col items-center gap-3 p-2'>
                <Image
                  width={500}
                  height={500}
                  src={'/meeting4.jpg'}
                  className={`${
                    isOpen ? 'w-[150px] h-[150px]' : 'w-[60px] h-[60px]'
                  } transition-all object-cover duration-500 rounded-full`}
                  alt='Profile Image'
                />
              </div>
              <div
                className={`${
                  isOpen ? 'scale-100' : 'scale-0 h-0 w-0'
                } transition-all overflow-hidden duration-500 flex flex-col items-center mb-5`}
              >
                <h2 className='text-xl font-semibold'>{userData.username}</h2>
                <p className='text-gray-500 bg-[#fee4ff] rounded px-1 text-sm'>
                  {userData.email}
                </p>
              </div>
            </div>

            {/* File Categories */}
            <div className='flex flex-col gap-1 m-1.5'>
              <span className='whitespace-nowrap p-2.5 text-xl'>
                Files and Links
              </span>

              {/* Documents */}
              <SidebarItem icon={<File className='text-gray-700' />} label='Document' bg='bg-gray-200' />

              {/* Photos */}
              <SidebarItem icon={<ImageIcon className='text-yellow-700' />} label='Photos' bg='bg-yellow-200' />

              {/* Videos */}
              <SidebarItem icon={<MonitorPlay className='text-teal-700' />} label='Videos' bg='bg-teal-200' />

              {/* Links */}
              <SidebarItem icon={<LinkIcon className='text-blue-700' />} label='Links' bg='bg-blue-200' />

              {/* Other Files */}
              <SidebarItem icon={<Copy className='text-rose-700' />} label='Other' bg='bg-rose-200' />
            </div>
          </div>

          {/* Upgrade Call-to-Action */}
          <div>
            <div
              className={`${
                isOpen ? 'scale-100' : 'scale-0 h-0 w-0'
              } transition-all overflow-hidden duration-500 flex flex-col items-center mb-5`}
            >
              <h2 className='text-xl font-semibold'>Upgrade to Pro</h2>
              <p className='text-gray-500 bg-[#fee4ff] rounded px-1 text-sm'>
                Get more storage and features
              </p>
              <button 
                onClick={()=>{
                  router.push("/upgrade")
                }} 
                className='mt-3 px-4 py-2 bg-pink-700 text-white rounded-lg hover:bg-pink-800 transition-all duration-300'
              >
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FileSidebar

/**
 * SidebarItem Component
 * Reusable item block for sidebar sections
 */
const SidebarItem = ({
  icon,
  label,
  bg,
}: {
  icon: React.ReactNode
  label: string
  bg: string
}) => {
  return (
    <div className='flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-neutral-800 cursor-pointer'>
      <div className={`p-2 rounded-lg ${bg}`}>{icon}</div>
      <span className='text-sm'>{label}</span>
    </div>
  )
}

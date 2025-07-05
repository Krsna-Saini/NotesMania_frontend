import LogoIcon from '@/components/Icons/logoIcon'
import { IconBrandFacebook, IconBrandGithub, IconBrandInstagram, IconBrandLinkedin } from '@tabler/icons-react'
import React from 'react'

const Footer = () => {
    return (
        <div className='p-4 md:p-10 lg:p-30'>
            <div className='border-2 border-gray-500 rounded-4xl p-4 md:p-20'>
                <div className='flex justify-between flex-col gap-10 pb-10   md:flex-row border-b border-gray-500'>
                    <div className='max-w-lg'>
                        <div className='flex gap-2 items-center'>
                            <LogoIcon />
                            <span>Notes Mania</span>
                        </div>
                        <p className='text-sm text-neutral-800 my-4 p-2 dark:text-gray-200'>
                            Built for learners, loved by students.Notes Mania helps you manage, edit, and
                            share your notes with simplicity and confidence.
                        </p>
                        <div className='flex gap-2 p-2'>
                            <IconBrandInstagram />
                            <IconBrandFacebook />
                            <IconBrandLinkedin />
                            <IconBrandGithub />
                        </div>
                    </div>
                    <div className="flex gap-3 md:gap-10 text-sm text-gray-600 dark:text-gray-400">
                        {/* Product */}
                        <div>
                            <h4 className="text-base font-semibold text-black dark:text-white mb-3">Product</h4>
                            <ul className="space-y-2">
                                <li><a href="/features" className="hover:underline">Group Chat</a></li>
                                <li><a href="/pricing" className="hover:underline">Ai-Assistant</a></li>
                                <li><a href="/integrations" className="hover:underline">Docs Manager</a></li>
                                <li><a href="/changelog" className="hover:underline">Pdf Editor</a></li>
                            </ul>
                        </div>

                        {/* Resources */}
                        <div>
                            <h4 className="text-base font-semibold text-black dark:text-white mb-3">Resources</h4>
                            <ul className="space-y-2">
                                <li><a href="/docs" className="hover:underline">Documentation</a></li>
                                <li><a href="/tutorials" className="hover:underline">Tutorials</a></li>
                                <li><a href="/blog" className="hover:underline">Blog</a></li>
                                <li><a href="/support" className="hover:underline">Support</a></li>
                            </ul>
                        </div>

                        {/* Company */}
                        <div>
                            <h4 className="text-base font-semibold text-black dark:text-white mb-3">Company</h4>
                            <ul className="space-y-2">
                                <li><a href="/about" className="hover:underline">About</a></li>
                                <li><a href="/careers" className="hover:underline">Careers</a></li>
                                <li><a href="/contact" className="hover:underline">Contact</a></li>
                                <li><a href="/partners" className="hover:underline">Partners</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div>
                    <div className='flex flex-col md:flex-row gap-10 justify-between py-5 mt-5'>
                        <span className='dark:text-gray-200 text-neutral-800 text-sm '>@ 2025 NotesMania. All rights reserved</span>
                        <div className='flex flex-wrap gap-3 md:text-base text-sm'>
                            <div className='underline'>Privacy Policy</div>
                            <div className='underline'>Terms of Service</div>
                            <div className='underline'>Cookies Settings</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer
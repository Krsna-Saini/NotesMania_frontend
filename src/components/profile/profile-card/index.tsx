import { themeStatetype } from '@/state/Global';
import React from 'react'
import { useSelector } from 'react-redux';
import { Verified } from "lucide-react";
const ProfileCard = () => {
    const user = useSelector((state: { global: themeStatetype }) => state.global.user);
    return (
        <div className='flex h-fit relative flex-col rounded-3xl overflow-hidden bg-accent gap-3 w-full scale-98'>
            <img src="/profile.jpg" height={800} width={800} className='absoulte z-10 top-0 w-full h-60 object-cover' alt="" />
            <div className='h-30 z-30 bottom-0 bg-accent w-full pl-6 pt-2'>
                <div className='-translate-y-1/2'>
                    <img src={user.profileImageUrl} alt="profile Image" className='min-w-32 size-32 rounded-full object-cover' />
                    <div className=' w-full p-2' >
                        <h1 className='md:text-xl text-lg font-semibold flex items-center gap-2 leading-0'>{user.username}<Verified className='size-5 text-green-600' /></h1>
                        <span className='text-xs leading-0'>{user.email}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProfileCard
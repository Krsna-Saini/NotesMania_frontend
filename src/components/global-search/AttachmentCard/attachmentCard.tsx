
import { motion } from 'framer-motion'
import { getIconFromFileType, handleDownload } from '@/lib/utils';
import { Loader2 } from 'lucide-react'
import { useState } from 'react';

export const AttachmentCard = ({
  fileName,
  fileUrl,
  fileType,
  uploadedAt,
}: {
  fileName: string;
  fileUrl: string;
  fileType: string;
  uploadedAt: Date;
}) => {
  const [dowloading, setdowloading] = useState(false);
   const icon = getIconFromFileType(fileType).image;
  const handleDownloadfnc = ({ fileName, fileUrl, fileType, setdowloading }: {
    fileName: string;
    fileUrl: string;
    fileType: string;
    setdowloading: React.Dispatch<React.SetStateAction<boolean>>;
  }) => {
    setdowloading(true);
    // Simulate download
    handleDownload({ fileName, fileUrl, fileType, setdowloading });

    setdowloading(false);
  };
  return (
    <div className='relative flex max-w-lg justify-between items-center'>
      <motion.div className='relative overflow-hidden z-40 bg-white dark:bg-neutral-900 w-80 flex flex-col items-center justify-start  p-2 md:p-4 mx-auto rounded-md shadow-sm'>
        {
          fileType.startsWith('image/') ? (
            <img src={fileUrl} alt ={fileName} className='h-60 w-full object-cover rounded' />
          ) : (
            <div className='flex items-center justify-center h-60 w-full bg-gray-200 dark:bg-neutral-700 rounded'>
              <img src={icon} alt={fileType} className='h-46 w-46' />
            </div>
          )
        }
        <div className='flex flex-col justify-between h-full w-full mt-2 text-center text-sm md:text-base'>
          <div className='flex justify-between w-full items-center gap-2 md:gap-4'>
            <motion.p className='text-neutral-700  dark:text-neutral-300 truncate'>
              {fileName}
            </motion.p>

          </div>
          <div className='flex justify-between text-sm mt-2 text-neutral-600 dark:text-neutral-400'>
            <motion.div className='text-xs md:text-sm flex items-center gap-1'>
              <span className='sm:flex hidden'>uploadedAt</span>{' '}
              {new Date(uploadedAt).toLocaleDateString()}
            </motion.div>
            <button
              onClick={() => handleDownloadfnc({ fileName, fileUrl, fileType, setdowloading })}
              className='rounded-lg px-2 py-1 w-fit shrink-0 hover:scale-105 cursor-pointer text-sm text-neutral-600 bg-accent dark:bg-neutral-800 dark:text-white shadow-input'
            >
              {dowloading ? <Loader2 className='animate-spin w-4 h-4' /> : 'Download'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
import { UserType } from "@/lib/utils"
import { UserCircle } from "lucide-react"

interface MessageCardProps {
  content: string
  sender: UserType
  query: string
}

export default function MessageCard({ content, sender, query }: MessageCardProps) {
  const highlightMatch = (text: string, keyword: string) => {
    if (!keyword) return text

    const parts = text.split(new RegExp(`(${keyword})`, "gi"))

    return parts.map((part, i) =>
      part.toLowerCase() === keyword.toLowerCase() ? (
        <mark
          key={i}
          className="bg-yellow-300 dark:bg-yellow-600 text-black dark:text-white rounded px-1"
        >
          {part}
        </mark>
      ) : (
        <span key={i}>{part}</span>
      )
    )
  }

  return (
    <div className="bg-white dark:bg-neutral-900 p-4 max-w-xs rounded-lg shadow-md mb-4">
      <div className="flex mb-2">
        {sender.profileImageUrl ? (
          <img
            src={sender.profileImageUrl}
            alt={sender.username}
            className="w-10 h-10 rounded-full object-cover mr-3"
          />
        ) : (
          <UserCircle size={40} className="text-gray-500" />
        )}
        <div className='text-start'>
          <span className="font-semibold text-start text-gray-800 dark:text-white">
          {sender.username}
        </span>
        <p className='text-xs text-gray-800 dark:text-gray-200'>{sender.email}</p>
        </div>
      </div>
      <div className='border-l-sky-300 mt-4 rounded-l border-l-4  pl-2'>
        <p className="text-gray-700 dark:text-gray-300">
          {highlightMatch(content, query)}
        </p>
      </div>

    </div>
  )
}
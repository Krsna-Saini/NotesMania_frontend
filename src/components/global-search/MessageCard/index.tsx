import { UserType } from "@/lib/utils"
import { UserCircle } from "lucide-react"
import { PointerHighlight } from "@/components/ui/pointer-highlight"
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
        <PointerHighlight
          key={i}
          rectangleClassName="bg-blue-100 dark:bg-blue-900 border-blue-300 dark:border-blue-700 leading-loose"
          pointerClassName="text-blue-500 h-3 w-3"
          containerClassName="inline-block mx-1"
        >
          <span className="relative z-10">{part}</span>
        </PointerHighlight>

      ) : (
        <span key={i}>{part}</span>
      )
    )
  }

  return (
    <div className="bg-white dark:bg-neutral-900 px-4 pb-4 max-w-xs max-h-60 overflow-y-auto rounded-lg shadow-md mb-4">
      <div className="flex mb-2 sticky top-0 backdrop-blur-lg z-20 pt-4">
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
        <div className="text-gray-700 dark:text-gray-300">
          {highlightMatch(content, query)}
        </div>
      </div>

    </div>
  )
}
import { UserType } from "@/lib/utils";
import { UserCircle } from "lucide-react";

export default function UserCard(data: UserType) {
  return (
    <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-xl p-4 max-w-sm transition hover:scale-[1.02] hover:shadow-2xl duration-300 w-86">
      <div className="flex items-center gap-4">
        {data.profileImageUrl ? (
          <img
            src={data.profileImageUrl}
            alt={data.username}
            className="w-26 h-26 rounded-full object-cover ring-2 ring-primary"
          />
        ) : (
          <div className="w-26 h-26 min-w-26 rounded-full bg-gray-200 dark:bg-neutral-700 flex items-center justify-center text-gray-500">
            <UserCircle size={36} />
          </div>
        )}
        <div className='w-40 text-start'>
          <h2 className="text-xl font-bold text-gray-900 truncate dark:text-white">
            {data.username}
          </h2>
          <p className="text-xs text-gray-500 truncate dark:text-gray-400">
            <span className="font-medium">{data.email}</span>
          </p>

        </div>

      </div>
      {data.description && (
        <p className="mt-4 text-sm line-clamp-2 text-gray-700 dark:text-gray-300">
          {data.description}
        </p>
      )}

    </div>
  )
}

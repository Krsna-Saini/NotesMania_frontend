import { groupType } from "@/lib/utils";

export default function GroupCard(data: groupType) {
  return (
    <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-xl p-6 max-w-sm transition hover:scale-[1.02] hover:shadow-2xl duration-300 w-80">
      <div className="flex items-center my-4">
        <img
          src={"/meeting4.jpg"}
          alt={data.name}
          className="w-full h-60 min-w-50 rounded-2xl object-cover ring-2 ring-primary"
        />

      </div>
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          {data.name}
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Led by <span className="font-medium">{data.leader?.username || "hello"}</span>
        </p>
      </div>
      {data.description && (
        <p className="mt-4 text-sm text-gray-700 dark:text-gray-300 line-clamp-3">
          {data.description}
        </p>
      )}
    </div>
  )
}
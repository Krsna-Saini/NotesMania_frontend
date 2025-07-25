'use client'
import React, { useState } from 'react'
import { useLazyGlobalSearchQuery } from '@/state/Api/search/index'
import { SearchProgressSubscription } from '@/state/wsApi'
import { MultiStepLoader } from '@/components/ui/multi-step-loader'
import { UserType, groupType, messageType, AttachmentType, Iblog } from '@/lib/utils'
import { useSelector } from 'react-redux'
import { themeStatetype } from '@/state/Global'
import { PlaceholdersAndVanishInput } from '@/components/ui/placeholder-and-vanish-input' // ensure this is installed
import { Cover } from '@/components/ui/cover'
import CardComponent from '@/components/blog/Card';
import UserCard from '@/components/global-search/userCard'
import GroupCard from '@/components/global-search/groupCard/groupCard'
import MessageCard from '@/components/global-search/MessageCard'
import { AttachmentCard } from '@/components/global-search/AttachmentCard/attachmentCard'
import ShowDetails from '@/components/blog/ShowDetail'
import { AiResponse } from '@/state/Api/ai-assistant/api'
interface LoadingState {
  data?: UserType[] | groupType[] | AttachmentType[] | Iblog[] | messageType[],
  type: keyof Data,
  status: string,
}
interface Data {
  user: UserType[],
  group: groupType[],
  attachment: AttachmentType[],
  blog: Iblog[],
  message: messageType[],
  aiQuery: AiResponse[],
  aiResponse: AiResponse[]
}

const StateKey: { [key: string]: number } = {
  "user": 1,
  "group": 2,
  "attachment": 3,
  "blog": 4,
  "message": 5,
  "userQuery":6,
  "aiQuery":7,
  "aiResponse": 8
}

const loadingStates = [
  { text: "searching Users" },
  { text: "searching Groups" },
  { text: "searching Attachments" },
  { text: "searching Blogs" },
  { text: "searching Messages" },
  {text:"searching user queries"},
  { text: "searching Ai queries" },
  {text:"searching Ai responses"},
  { text: "search completed" },
]

const PlaceholdersArray = [
  "Search for users",
  "Search for groups",
  "Search for messages",
  "Search for blogs",
  "Search for attachments",
  "Search for Ai queries"
]

const Page = () => {
  const userId = useSelector((state: { global: themeStatetype }) => state.global.user.id)
  const [query, setQuery] = useState("")
  const [showData, setShowData] = useState<Iblog | null>(null);
  const [loadingState, setLoadingState] = useState(false)
  const [currentState, setCurrentState] = useState(0)
  const [prevQuery,setPrevQuery]=useState("");

  const [data, setData] = useState<Data>({
    user: [],
    group: [],
    attachment: [],
    blog: [],
    message: [],
    aiQuery:[],
    aiResponse: []
  })

  const [searchQuery] = useLazyGlobalSearchQuery()

  function handleSearchProgress(progress: LoadingState) {
    if (progress?.status === "done") {
      setCurrentState(StateKey[progress?.type || "user"]);
      setData((prevData) => ({
        ...prevData,
        [progress.type]: progress.data || []
      }));
      if (progress?.type === "aiResponse") {
        setPrevQuery(query);
        setTimeout(() => setLoadingState(false), 800);
      }
    }
  }

  const handleSearch = () => {
    setLoadingState(true);
    setCurrentState(0);
    setData({ user: [], group: [], attachment: [], blog: [], message: [],aiQuery:[], aiResponse: [] });
    searchQuery({ searchTerm: query, userId }).then((res) => {
      if (res.error) {
        console.error("Search failed:", res.error);
        setLoadingState(false);
      } else {
        console.log("Search initiated");
      }
    });
  }

  const handleShowDetail = (data: Iblog) => {
    setShowData(data);
  }
  const handleClose = () => {
    setShowData(null)
  }

  return (
    <div>
      <div className='mt-20 flex flex-col items-center px-2 space-y-3 md:space-y-5 lg:space-y-8 max-w-2xl mx-auto text-center'>
        <span className='bg-accent text-accent-foreground p-2 rounded-full text-sm'>NotesMania Search</span>
        <h1 className='text-xl md:text-2xl lg:text-5xl font-semibold '>Search once. <Cover>Discover</Cover>everything </h1>
        <p>
          Discover insights, tools, and stories from the NotesMania community — from productivity hacks to academic wins, everything you need to thrive.
        </p>
      </div>
      {/* Search section */}
      <div className='md:mt-10 mt-5'>
        <PlaceholdersAndVanishInput
          placeholders={PlaceholdersArray}
          onSubmit={handleSearch}
          onChange={(e) => setQuery(e.target.value)}
        />

        <MultiStepLoader currentState={currentState} loading={loadingState} loadingStates={loadingStates} />
        <SearchProgressSubscription onSearchProgress={handleSearchProgress} />

        {!loadingState && (
          <div className="space-y-6 mt-10">
            {/* User Results */}
            {data.user.length > 0 && (
              <section className='w-screen '>
                <h2 className="text-2xl text-center font-semibold my-4"><Cover>Users</Cover></h2>
                <div className="flex flex-wrap items-center space-x-3 space-y-3">
                  {data.user.map((user, idx) => (
                    <UserCard
                      key={idx}
                      {...user}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Group Results */}
            {data.group.length > 0 && (
              <section className='w-screen'>
                <h2 className="text-2xl text-center font-semibold my-4"><Cover>Groups</Cover></h2>
                <div className="flex flex-wrap items-center space-x-3 space-y-3">
                  {data.group.map((group, idx) => (
                    <GroupCard
                      key={idx}
                      {...group}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Messages */}
            {data.message.length > 0 && (
              <section className='w-screen'>
                <h2 className="text-2xl text-center font-semibold my-4"><Cover>Messages</Cover></h2>
                <div className="flex flex-wrap items-center space-x-3 space-y-3">
                  {data.message.map((msg, idx) => (
                    <MessageCard
                      key={idx}
                      content={msg.content || ""}
                      sender={msg.sender as UserType}
                      query={prevQuery}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Blogs */}
            {data.blog.length > 0 && (
              <section className='w-screen'>
                <h2 className="text-2xl text-center font-semibold my-4"><Cover>Blogs</Cover></h2>
                <div className="flex flex-wrap items-center space-x-3 space-y-3">
                  {data.blog.map((blog, idx) => (
                    <CardComponent
                      key={idx}
                      data={blog}
                      handleShowDetail={handleShowDetail}
                    ></CardComponent>
                  ))}
                </div>
              </section>
            )}

            {/* Attachments */}
            {data.attachment.length > 0 && (
              <section className='w-screen'>
                <h2 className="text-2xl text-center font-semibold my-4"><Cover>Attachments</Cover></h2>
                <div className="flex flex-wrap items-center space-x-3 space-y-3">
                  {data.attachment.map((file, idx) => (
                    <AttachmentCard
                      key={idx}
                      fileName={file.fileName}
                      fileUrl={file.fileUrl}
                      fileType={file.fileType}

                      uploadedAt={file.uploadedAt}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
      <ShowDetails showData={showData} onClose={handleClose} />
    </div>
  )
}

export default Page




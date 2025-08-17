'use client'

import { useState } from "react"
import { useParams } from "next/navigation"
import ChatInput from "@/components/Groups/ChatBoxInput/Index"
import ChatNavbar from "@/components/Groups/Navbar"
import ChatBox from "@/components/Groups/chatBox"
import { useSelector } from "react-redux"
import { themeStatetype } from "@/state/Global"
import { TypingUserSubscription } from "@/state/wsApi"
import Sidebar from "@/components/Groups/Sidebar"
import FileSidebar from "@/components/Groups/fileSidebar"
import { useIsMobile } from "@/hooks/use-mobile"
import { useGetGroupByIdQuery } from "@/state/Api/group/api"
import { Skeleton } from "@/components/ui/skeleton"
import { messageType } from "@/lib/utils"

const GroupDetail = () => {
  // Extract group ID from the route
  const { id } = useParams()

  // Fetch group data using the group ID
  const { data, isLoading, isError, isFetching, refetch } = useGetGroupByIdQuery({ groupId: id ? String(id) : "" }, {
    skip: !id || id === "_auto",
  })

  const GroupInfo = data?.data.getGroup

  // Get current logged-in user
  const userData = useSelector((state: { global: themeStatetype }) => state.global.user)

  // UI state for toggling sections
  const [isChatOpen, setIsChatOpen] = useState(true)
  const [isFileOpen, setIsFileOpen] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [selectedMessage, setSelectedMessage] = useState<messageType | null>(null)

  // select a message to reply
  const selectMessage = (msg: messageType) => {
    if (!msg.content?.trim()) return;
    setSelectedMessage(msg);
  }
  // Typing status tracking
  const [typingUsers, setTypingUsers] = useState<string[]>([])
  const [sendingMessage, setSendingMessage] = useState(false)

  // total member typing 
  const typingMembers = GroupInfo?.members?.filter((member) => (typingUsers.includes(member.member._id || "") && member.member._id !== userData.id))

  // Determine screen size for responsive handling
  const isMobile = !useIsMobile()

  // Toggle Chat section
  const openChat = () => {
    if (isMobile && isFileOpen && !isChatOpen) {
      setIsFileOpen(false)
      setTimeout(() => setIsChatOpen(true), 500)
    } else {
      setIsChatOpen(!isChatOpen)
    }
  }

  // Toggle File section
  const openFile = () => {
    if (isMobile && isChatOpen && !isFileOpen) {
      setIsChatOpen(false)
      setTimeout(() => setIsFileOpen(true), 500)
    } else {
      setIsFileOpen(!isFileOpen)
    }
  }

  // Callback for tracking typing users
  const handleTypingUser = (typingUser: string[]) => {
    setTypingUsers(typingUser)
  }

  // Handle invalid or error case
  if (isError) return <div>Error</div>

  // Show a default screen when creating a new group (e.g., "_auto" route)
  if (id === "_auto") {
    return (
      <div className="h-full w-screen flex absolute top-0 overflow-hidden bg-white dark:bg-black">
        <div className="h-full flex w-fit">
          <Sidebar groupMembers={[]} isMenuOpen={true} isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
        </div>
        <div className="bg-[url('/chatbackground.jpg')] invert dark:invert-0 bg-center w-full p-2" />
      </div>
    )
  }

  return (
    <div className="h-full w-screen flex absolute top-0 bg-white dark:bg-neutral-900">

      {/* Sidebar with group members */}
      <div className="h-full flex w-fill">
        <Sidebar
          groupMembers={GroupInfo?.members || []}
          isMenuOpen={isMenuOpen}
          isOpen={isChatOpen}
          setIsOpen={openChat}
        />
      </div>

      {/* Main Chat Section */}
      <div className="w-full py-2 ml-1 bg-white dark:bg-neutral-900">

        {isLoading ? (

          // Loading skeleton while group data is fetching
          <div className="flex flex-col h-full w-full">
            <div className="w-full h-16 flex justify-between">
              <div className="flex gap-1 items-center justify-between">
                <Skeleton className="size-10 rounded-full" />
                <div className="flex flex-col justify-between h-10">
                  <Skeleton className="w-40 h-5" />
                  <Skeleton className="w-30 h-3" />
                </div>
              </div>
              <div className="gap-2 md:flex items-center hidden">
                <Skeleton className="w-20 h-10 rounded-lg" />
                <Skeleton className="w-20 h-10 rounded-lg" />
                <Skeleton className="w-20 h-10 rounded-lg" />
              </div>
            </div>
            <Skeleton className="h-full w-full m-2 mx-auto" />
          </div>
        ) : (

          <div className="flex flex-col relative h-full border rounded-lg shadow-md">

            {/* Real-time typing user updates */}
            <TypingUserSubscription groupId={String(id)} onTypingUser={handleTypingUser} />

            {/* Top navigation bar */}
            {GroupInfo && (
              <ChatNavbar
                refetchLoading={isFetching}
                refetch={refetch}
                typingUsers={typingMembers?.length || 0}
                openChat={openChat}
                openFile={openFile}
                isMenuOpen={isMenuOpen}
                setIsMenuOpen={setIsMenuOpen}
                isChatOpen={isChatOpen}
                isFileOpen={isFileOpen}
                GroupInfo={GroupInfo}
              />
            )}

            {/* Messages */}
            <ChatBox
              typingMembers={typingMembers}
              setSendingMessage={setSendingMessage}
              groupId={String(id)}
              selectMessage={selectMessage}
            />

            {/* Message Input */}
            <div className="w-full flex items-center justify-center mb-2">
              <ChatInput
                sendingMessage={sendingMessage}
                setSendingMessage={setSendingMessage}
                groupId={GroupInfo?._id ?? ""}
                senderId={userData.id}
                selectedMessage={selectedMessage}
                setSelectedMessage={setSelectedMessage}
              />
            </div>

          </div>
        )}
      </div>

      {/* File Section Sidebar */}
      <div className="h-full flex w-fit">
        <FileSidebar isOpen={isFileOpen} setIsOpen={openFile} />
      </div>

    </div>
  )
}

export default GroupDetail

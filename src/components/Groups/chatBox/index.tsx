import React, { Dispatch, SetStateAction } from "react";
import MessageComp from "@/components/Groups/Message/Index";
import MessageSubscription from "@/state/wsApi";
import { messageType } from "@/lib/utils";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { themeStatetype } from "@/state/Global";
import { useGetMessagesByIdQuery } from "@/state/Api/group/api";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton"; // ✅ Skeleton loader

// Define local type for wrapped message
type MessageType = {
  message: messageType;
};

const ChatBox = ({
  groupId,
  setSendingMessage
}: {
  groupId: string;
  setSendingMessage: Dispatch<SetStateAction<boolean>>;
}) => {
  // Query to fetch messages by group ID
  const {
    data: chatData,
    refetch: refetchMessages,
    isLoading,
  } = useGetMessagesByIdQuery({ groupId }, {
    skip: !groupId
  });

  const [messages, setMessages] = useState<MessageType[]>([]); // List of messages
  const bottomDivRef = useRef<HTMLDivElement>(null); // Reference to scroll anchor
  const userData = useSelector((state: { global: themeStatetype }) => state.global.user);
  const [isVisible, setIsVisible] = useState(false); // Tracks if bottom is visible
  const [newMessage, setNewMessage] = useState(0); // Count of unseen messages
  const userId = userData?.id;

  // Refetch messages when group changes
  useEffect(() => {
    refetchMessages();
  }, [groupId, refetchMessages]);

  // Set messages on data fetch
  useEffect(() => {
    if (chatData?.data?.getGroup?.messages) {
      setMessages(chatData.data.getGroup.messages);
    }
  }, [chatData?.data?.getGroup?.messages, groupId]);

  // Handle new real-time message
  const handleNewMessage = (newMessage: messageType) => {
    setMessages((prev) => [...prev, { message: newMessage }]);
    if (!isVisible) {
      setNewMessage((prev) => prev + 1);
    }
    setSendingMessage(false);
  };

  // Auto-scroll on new message if visible
  useLayoutEffect(() => {
    if (isVisible) {
      bottomDivRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length]);

  // Observe if bottom is visible for scroll detection
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { root: null, threshold: 0.5 }
    );

    const currentRef = bottomDivRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  // Reset unseen message counter if bottom visible
  useEffect(() => {
    if (isVisible) {
      setNewMessage(0);
    }
  }, [isVisible]);

  return (
    <div className="flex flex-col overflow-y-scroll max-h-full h-full">
      {/* Real-time message listener */}
      <MessageSubscription groupId={groupId} onNewMessage={handleNewMessage} />

      <div className="relative flex overflow-y-auto min-h-[75%] overflow-x-hidden flex-col">

        {/* Skeleton Loading */}
        {
          isLoading ? (
            // Render loading placeholders while messages are fetched
            <div className="flex flex-col gap-4 md:px-4 py-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className={`flex ${i % 2 === 0 ? "justify-start" : "justify-end"}`}>
                  <div className="flex flex-col items-start ">
                    <div className="flex gap-1 items-center justify-center mb-1">
                      <Skeleton className="size-10 rounded-full" />
                      <div className="space-y-1">
                        <Skeleton className="h-4 w-[150px] rounded-xl" />
                        <Skeleton className="h-4 w-[200px] rounded-xl" />
                      </div>
                    </div>
                    <Skeleton className="h-30 ml-10 w-[350px] rounded-xl" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              {/* Render all messages */}
              {messages.map((msgWrapper, index) => {
                const previous_msg = messages[index - 1]?.message;
                const next_msg = messages[index + 1]?.message;
                const msg = msgWrapper.message;

                // Determine message group position for styling
                let message_Location: "top" | "middle" | "bottom" = "top";

                if (
                  previous_msg &&
                  next_msg &&
                  previous_msg?.sender?.id === msg.sender?.id &&
                  next_msg?.sender?.id === msg.sender?.id
                ) {
                  message_Location = "middle";
                } else if (
                  previous_msg &&
                  previous_msg?.sender?.id === msg.sender?.id &&
                  (!next_msg || (next_msg && next_msg?.sender?.id !== msg.sender?.id))
                ) {
                  message_Location = "bottom";
                }

                // Render critical message type
                if (msg?.type === "critical") {
                  return (
                    <div
                      key={index}
                      className="w-full py-1 my-2 text-sm text-center font-semibold text-pink-600 bg-rose-50"
                    >
                      <span className="mr-1 underline underline-offset-[2.5px] cursor-pointer text-rose-600">
                        @{msg.sender?.username}:
                      </span>
                      {msg.content}
                    </div>
                  );
                }

                // Render standard message
                return (
                  <div
                    key={index}
                    className={`flex w-full px-4
                      ${msg?.sender?.id === userId ? "justify-end" : "justify-start ml-3 md:ml-10"}
                      ${msg?.sender?.id === userId && "mt-2"}`}
                  >
                    <div className="w-fit">
                      <MessageComp
                        message={msg}
                        userMessage={msg.sender?.id === userId}
                        message_location={message_Location}
                      />
                    </div>
                  </div>
                );
              })}
            </>
          )
        }
        {/* Bottom anchor for scroll tracking */}
        <div className="min-h-10 w-full" ref={bottomDivRef}></div>
      </div>

      {/* Floating new message notification */}
      <div
        className={`${!newMessage && "hidden"} absolute bottom-24 md:bottom-28 right-6 flex items-center gap-2 bg-accent rounded-full p-2 px-4`}
      >
        <span className="absolute right-0.5 -top-2">
          <Badge className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums">
            {newMessage < 21 ? newMessage : "20+"}
          </Badge>
        </span>
        <Image
          height={300}
          width={300}
          src="/newMessage.gif"
          alt="newMessage"
          className="h-[30px] w-[30px]"
        />
        <span>Message</span>
      </div>

      {/* Scroll to bottom button */}
      {!isVisible && (
        <div className="absolute bottom-24 md:bottom-28 right-1/2">
          <button
            onClick={() => {
              bottomDivRef.current?.scrollIntoView({ behavior: "smooth" });
            }}
            className="hover:bg-accent cursor-pointer backdrop-blur-sm rounded-full p-2"
          >
            <ArrowDown size={20} className="text-accent-foreground" />
          </button>
        </div>
      )}
    </div>
  );
};

export default React.memo(ChatBox);

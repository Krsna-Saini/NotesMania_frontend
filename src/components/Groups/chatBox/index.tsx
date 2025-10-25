import React, { Dispatch, SetStateAction, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { useGetMessagesByIdQuery } from "@/state/Api/group/api";
import { themeStatetype } from "@/state/Global";
import MessageSubscription from "@/state/wsApi";
import { IGroupMember, messageType } from "@/lib/utils";
import { ArrowDown, Loader2 } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import WrappedMessage from "../FeaturedMessage";

const ChatBox = ({ groupId, setSendingMessage, typingMembers, selectMessage }: {
  typingMembers?: IGroupMember[]
  groupId: string;
  setSendingMessage: Dispatch<SetStateAction<boolean>>;
  selectMessage: (msg: messageType) => void
}) => {
  const [messages, setMessages] = useState<messageType[]>([]);
  const [cursor, setCursor] = useState<string | undefined>(undefined);
  const [hasMore, setHasMore] = useState(true);
  const topDivRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const bottomDivRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [newMessage, setNewMessage] = useState(0);
  const [isOnTop, setIsOnTop] = useState(false);
  const userData = useSelector((state: { global: themeStatetype }) => state.global.user);
  const userId = userData?.id;

  const oldScrollHeightRef = useRef<number>(0);
  const oldScrollTopRef = useRef<number>(0);
  const loadingMoreRef = useRef<boolean>(false);

  const {
    data: chatData,
    isFetching,
    isLoading,
  } = useGetMessagesByIdQuery(
    { groupId, cursor, limit: 20 },
    { skip: !groupId || !hasMore || !isOnTop },
  );

  const sampleTypingMembers = typingMembers?.slice(0, 2).map((m) => ({
    id: m.member._id || "",
    name: m.member.username,
    designation: "",
    image: m.member.profileImageUrl || "/meeting4.jpg",
  })) || [];
  
  useEffect(() => {
    if (chatData?.data?.listMessages?.messages?.length) {
      const newMessages = chatData.data.listMessages.messages;
      if (newMessages.length > 0) {
        if (cursor) {
          setCursor(newMessages[newMessages.length - 1]._id);
        }
        else {
          setCursor(newMessages[0]._id)
        }
      }
      setMessages((prev) =>
        cursor ? [...newMessages, ...prev] : [...newMessages]
      );
      setHasMore(chatData.data.listMessages.hasMore);
    }
  }, [chatData?.data]);

  useLayoutEffect(() => {
    if (loadingMoreRef.current) {
      const newHeight = containerRef.current?.scrollHeight || 0;
      const delta = newHeight - oldScrollHeightRef.current;
      const prevScroll = oldScrollTopRef.current || 0;
      if (containerRef.current) {
        containerRef.current.scrollTop = prevScroll + delta;
      }
      loadingMoreRef.current = false;
    }
  }, [messages.length]);

  useLayoutEffect(() => {
    if (isVisible) {
      bottomDivRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length, isVisible, typingMembers]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, { threshold: 1 });

    const node = bottomDivRef.current;
    if (node) observer.observe(node);
    return () => {
      if (node) observer.unobserve(node);
    };
  }, []);

  useEffect(() => {
    if (isVisible) setNewMessage(0);
  }, [isVisible]);

  const handleNewMessage = (msg: messageType) => {
    setMessages((prev) => [...prev, msg]);
    if (!isVisible) setNewMessage((prev) => prev + 1);
    setSendingMessage(false);
  };
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {

      if (entry.isIntersecting && hasMore) {
        if (containerRef.current) {
          oldScrollHeightRef.current = containerRef.current.scrollHeight;
          oldScrollTopRef.current = containerRef.current.scrollTop;
          loadingMoreRef.current = true;
        }
        setIsOnTop(true);
      }
      else {
        setIsOnTop(false);
      }
    }, { threshold: 1 });

    const node = topDivRef.current;
    if (node) observer.observe(node);
    return () => {
      if (node) observer.unobserve(node);
    };
  }, [cursor, hasMore]);
  return (
    <div className="flex flex-col overflow-y-scroll max-h-full h-full" ref={containerRef}>
      <MessageSubscription groupId={groupId} onNewMessage={handleNewMessage} />
      {
          isFetching && (
            <div className="absolute top-18 left-1/2 -translate-x-1/2 z-10 flex gap-2 items-center">
              <span className="text-[1.1rem]">Loading</span><Loader2 className="animate-spin text-accent-foreground" />
            </div>
          )
        }
      <div className="relative flex flex-col-reverse min-h-[75%] overflow-x-hidden">
        {typingMembers && typingMembers.length > 0 && (
          <div className="flex gap-2 mt-2 md:text-base text-sm  ml-3">
            <div className="flex items-center -space-x-2">
              <div className="scale-[0.6] z-40">
                <AnimatedTooltip items={sampleTypingMembers} />
              </div>
              {typingMembers.length > 3 && (
                <Badge className="rounded-full p-0.5 z-40 size-8 bg-accent text-accent-foreground font-semibold">
                  +{typingMembers.length - 3}
                </Badge>
              )}

            </div>
            <div className="flex items-center gap-1">
              <span>typing</span>
              <Image src="/loading.gif" height={200} width={200} className="size-14 -translate-x-4" alt="loading" />
            </div>
          </div>
        )}
        {isLoading && messages.length === 0 ? (
          <div className="flex flex-col gap-4 md:px-4 py-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className={`flex ${i % 2 === 0 ? "justify-start" : "justify-end"}`}>
                <div className="flex flex-col items-start">
                  <div className="flex gap-1 items-center justify-center mb-1">
                    <Skeleton className="size-10 rounded-full" />
                    <div className="space-y-1">
                      <Skeleton className="h-4 w-[150px]" />
                      <Skeleton className="h-4 w-[200px]" />
                    </div>
                  </div>
                  <Skeleton className="h-30 ml-10 w-[350px]" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {messages.slice().reverse().map((msgWrapper, revIndex) => {
              const origIndex = messages.length - 1 - revIndex;
              const msg = messages[origIndex];
              const previous = messages[origIndex - 1];
              const next = messages[origIndex + 1];
              let position: "top" | "middle" | "bottom" = "top";

              if (previous?.sender?._id === msg.sender?._id && next?.sender?._id === msg.sender?._id) {
                position = "middle";
              } else if (previous?.sender?._id === msg.sender?._id) {
                position = "bottom";
              }

              if (msg.type === "critical") {
                return (
                  <div
                    key={msg._id || msg.id}
                    className="w-full py-1 my-2 text-sm text-center font-semibold text-pink-600 bg-rose-50"
                  >
                    <span className="mr-1 underline underline-offset-[2.5px] cursor-pointer text-rose-600">
                      @{msg.sender?.username}:
                    </span>
                    {msg.content}
                  </div>
                );
              }
              return (
                <div
                  key={msg._id || msg.id}
                  id={`message-${msg._id || msg.id}`}
                  className={`flex w-full px-4 ${msg.sender?._id === userId ? "justify-end" : "justify-start ml-3 md:ml-10"}`}
                >
                  <div className="w-fit">
                    <WrappedMessage
                      msg={msg}
                      selectMessage={selectMessage}
                      position={position}
                      userId={userId}
                    />
                  </div>
                </div>
              );
            })}
          </>
        )}
        <div ref={topDivRef} className={`  ${(hasMore && isFetching)?"hidden":"flex"} mx-auto gap-2 min-h-10 items-center`}>
          {!hasMore && (
            <span className="text-sm text-muted-foreground">No more messages</span>
          )}
        </div>

        
      </div>

      <div className="min-h-5 w-full" ref={bottomDivRef}></div>

      {newMessage > 0 && (
        <div className="absolute bottom-24 md:bottom-28 right-6 flex items-center gap-2 bg-accent rounded-full p-2 px-4">
          <span className="absolute right-0.5 -top-2">
            <Badge className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums">
              {newMessage < 21 ? newMessage : "20+"}
            </Badge>
          </span>
          <Image src="/newMessage.gif" alt="newMessage" width={30} height={30} />
          <span>Message</span>
        </div>
      )}

      {!isVisible && (
        <div className="absolute bottom-24 md:bottom-28 right-1/2">
          <button
            onClick={() => bottomDivRef.current?.scrollIntoView({ behavior: "smooth" })}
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

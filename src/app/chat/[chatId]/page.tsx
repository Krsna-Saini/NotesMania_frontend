"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import InputMessage from "@/components/AI-Assistant/InputText/Index";
import AppSidebar from "@/components/AI-Assistant/Sidebar/Index";
import { useSidebar } from "@/components/ui/sidebar";
import { sendMessage } from "@/lib/helper/sendAiMessage";
import AIHeader from "@/components/AI-Assistant/AiHeader";
import AiMessages from "@/components/AI-Assistant/AiMessages";
import { useParams } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { setMessages } from "@/state/Global";
import { RootState } from "@/state/store";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAppendMessageMutation,
  useLazyGetAiChatByIdQuery,
} from "@/state/Api/ai-assistant/api";
import SearchChat from "@/components/AI-Assistant/search-chat";

const Chat = () => {
  // Mutation to append messages to existing chat
  const [appendMessage] = useAppendMessageMutation();

  // Global Redux state selectors
  const messages = useSelector((state: RootState) => state.global.messages);
  const newChatId = useSelector((state: RootState) => state.global.newChatId);
  const dispatch = useDispatch();

  // Get current chat ID from URL params
  const { chatId }: { chatId: string } = useParams();

  // Sidebar context and local state
  const { toggleSidebar } = useSidebar();
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenSearch, setIsOpenSearch] = useState(false);

  // Ref to control the input component
  const inputRef = useRef<{
    setValue: (val: string) => void;
    getValue: () => string;
    clear: () => void;
  }>(null);

  // UI and control states
  const [loading] = useState<boolean>(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [animateInputToBottom, setAnimateInputToBottom] = useState(false);
  const [triggerGetChatById] = useLazyGetAiChatByIdQuery();
  const [fetchingMessages, setFetchingMessages] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  // Effect: Fetch chat messages when chatId changes
  useEffect(() => {
    const timeout = setTimeout(() => {
      setAnimateInputToBottom(true);
    }, 100);

    // Scroll input into view smoothly
    document.getElementById("targetDiv")?.scrollIntoView({ behavior: "smooth" });

    if (!chatId || chatId === newChatId) return;

    const fetchData = async () => {
      setFetchingMessages(true);
      const { data } = await triggerGetChatById({ chatId });

      setIsError(!!data?.errors);
      dispatch(setMessages(data?.data?.getAiChatById?.Messages || []));
      setFetchingMessages(false);
    };

    fetchData();

    return () => clearTimeout(timeout);
  }, [chatId, triggerGetChatById, newChatId, dispatch]);

  // Memoized selected text state for follow-up queries
  const [selectedTextForQuery, _setSelectedTextForQuery] = useState("");
  const setSelectedTextForQuery = useCallback((text: string) => {
    _setSelectedTextForQuery(text);
  }, []);

  // Copy message content to clipboard with feedback
  const handleCopy = useCallback((content: string, index: number) => {
    navigator.clipboard.writeText(content).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    });
  }, []);

  // Send a new user message to AI
  const sendMessageToAi = useCallback(
    (InputMessage: string) => {
      if (chatId.trim() === "") return;

      sendMessage({
        selectedTextForQuery,
        inputText: InputMessage,
        chatId,
        appendMessage,
      });
    },
    [selectedTextForQuery, chatId, appendMessage]
  );

  // Send an edited message along with selected context
  const sendEditedMessageToAi = useCallback(
    (InputMessage: string, selectedText: string) => {
      if (chatId.trim() === "") return;

      sendMessage({
        selectedTextForQuery: selectedText,
        inputText: InputMessage,
        chatId,
        appendMessage,
      });
    },
    [chatId, appendMessage]
  );

  // Fallback UI in case of error fetching chat data
  if (isError) {
    return (
      <div className="h-[100vh] flex items-center justify-center">
        <p className="text-red-500">Error fetching messages. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="h-[100vh] overflow-hidden absolute top-0 w-full dark:bg-neutral-900 bg-white dark:text-white">
      {/* Header with sidebar control and chat session info */}
      <AIHeader
        id={chatId}
        open={isOpen}
        setIsOpen={setIsOpen}
        toggleSidebar={toggleSidebar}
      />
      <SearchChat isOpen={isOpenSearch} onClose={()=>setIsOpenSearch(false)}/>
      {/* Sidebar for chat history and navigation */}
      <AppSidebar isOpen={isOpen} setIsOpen={setIsOpen}  openSerch={()=>{setIsOpenSearch(true)}} />

      {/* Skeleton loading state when fetching messages */}
      {fetchingMessages && messages.length === 0 && (
        <div className="absolute top-40 w-screen h-4/5 flex gap-10 flex-col md:px-30">
          <Skeleton className="w-1/2 h-1/9 translate-x-full" />
          <Skeleton className="w-4/5 h-4/6 mr-1/2" />
        </div>
      )}

      {/* Chat message history display */}
      <AiMessages
        sendMessage={sendEditedMessageToAi}
        setSelectedTextForQuery={setSelectedTextForQuery}
        loading={loading}
        handleCopy={handleCopy}
        copiedIndex={copiedIndex}
        chatId={chatId}
        messages={messages}
      />

      {/* Input message component pinned at bottom */}
      <div
        className={`${
          animateInputToBottom ? "-bottom-14" : "bottom-1/3"
        } transition-all duration-700 md:px-4 bg-transparent px-2 flex flex-col-reverse gap-1 items-center justify-center absolute w-full dark:text-white z-10`}
      >
        <InputMessage
          chatStarted={chatId !== ""}
          selectedTextForQuery={selectedTextForQuery}
          setSelectedTextForQuery={setSelectedTextForQuery}
          ref={inputRef}
          sendMessage={sendMessageToAi}
        />
      </div>
    </div>
  );
};

export default React.memo(Chat);

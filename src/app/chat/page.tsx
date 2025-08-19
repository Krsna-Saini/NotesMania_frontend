"use client";

import React, { useState, useRef, useCallback } from "react";
import InputMessage from "@/components/AI-Assistant/HomePageInput";
import AppSidebar from "@/components/AI-Assistant/Sidebar/Index";
import { useSidebar } from "@/components/ui/sidebar";
import { sendMessage } from "@/lib/helper/sendAiMessage";
import AIHeader from "@/components/AI-Assistant/AiHeader";
import { useAppendMessageMutation } from "@/state/Api/ai-assistant/api";
import SearchChat from "@/components/AI-Assistant/search-chat";

const Chat = () => {
  // RTK Query mutation hook to append a new message to the chat state/store
  const [appendMessage] = useAppendMessageMutation();
  
  const [isOpenSearch, setIsOpenSearch] = useState(false);
  // Sidebar state and toggle function from context
  const { toggleSidebar } = useSidebar();
  const [isOpen, setIsOpen] = useState(false); // Local state for sidebar open/close

  // Ref to access input component methods (e.g., setValue, getValue, clear)
  const inputRef = useRef<{
    setValue: (val: string) => void;
    getValue: () => string;
    clear: () => void;
  }>(null);

  /**
   * Handles sending a user message to the AI model.
   * Memoized with `useCallback` to prevent unnecessary re-renders.
   * @param InputMessage - The message entered by the user
   * @param chatId - Unique identifier for the current chat session
   */
  const sendMessageToAi = useCallback(
    (InputMessage: string, chatId: string) => {
      sendMessage({
        selectedTextForQuery: "", // No text selection for now
        inputText: InputMessage,
        chatId,
        appendMessage,
      });
    },
    [appendMessage]
  );

  return (
    <div className="h-[100vh] w-full overflow-hidden absolute top-0 dark:bg-neutral-900 bg-white dark:text-white">
      {/* Header with sidebar toggle and chat info */}
      <AIHeader
        id={""} // You can later pass a dynamic chat ID here
        open={isOpen}
        setIsOpen={setIsOpen}
        toggleSidebar={toggleSidebar}
      />
      <SearchChat isOpen={isOpenSearch} onClose={()=>setIsOpenSearch(false)}/>
      {/* Sidebar (chat history, settings, etc.) */}
      <AppSidebar setIsOpen={setIsOpen} isOpen={isOpen} openSerch={()=>{setIsOpenSearch(true)}} />

      {/* Chat input component */}
      <div className="absolute bottom-1/3 w-full flex flex-col-reverse items-center justify-center px-2 md:px-4 gap-1 z-10 bg-transparent transition-all duration-700 dark:text-white">
        <InputMessage ref={inputRef} sendMessage={sendMessageToAi} />
      </div>
    </div>
  );
};

export default React.memo(Chat);

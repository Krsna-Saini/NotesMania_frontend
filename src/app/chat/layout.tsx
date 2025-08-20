'use client'
import InputMessage from "@/components/AI-Assistant/InputText/Index";
import AppSidebar from "@/components/AI-Assistant/Sidebar/Index";
import { sendMessage } from "@/lib/helper/sendAiMessage";
import { useAppendMessageMutation } from "@/state/Api/ai-assistant/api";
import { useParams } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { createContext } from "react";
import SearchChat from "@/components/AI-Assistant/search-chat";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const ChatContext = createContext<any>(null);
export default function ChatLayout({ children }: { children: React.ReactNode }) {

    // Sidebar context and local state
    const [isOpen, setIsOpen] = useState(false);
    const [isOpenSearch, setIsOpenSearch] = useState(false);
    const inputRef = useRef<{
        setValue: (val: string) => void;
        getValue: () => string;
        clear: () => void;
    }>(null);
    const { chatId }: { chatId: string } = useParams();
    const [selectedTextForQuery, setSelectedTextForQuery] = useState("");
    const [appendMessage] = useAppendMessageMutation();
    const sendMessageToAi = useCallback(
        (InputMessage: string) => {
            if (!chatId) return;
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
    const createChatAndSendMessageToAi = useCallback(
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
        <ChatContext.Provider value={{ setSelectedTextForQuery, selectedTextForQuery }}  >
            <SearchChat isOpen={isOpenSearch} onClose={() => setIsOpenSearch(false)} />
            <div className="flex w-screen">
                {/* Shared Sidebar */}
                <AppSidebar setIsOpen={setIsOpen} isOpen={isOpen} openSerch={() => { setIsOpenSearch(true) }} />

                {/* Page-specific content */}
                <div className="flex-1 absolute w-full h-full">
                    {children}
                    <div
                        className={`absolute ${chatId ? "bottom-5" : "bottom-1/3"} w-full flex flex-col-reverse items-center justify-center px-2 md:px-4 gap-1 z-10 bg-transparent transition-all duration-700 dark:text-white`}
                    >
                        <InputMessage
                            createNewChat={createChatAndSendMessageToAi}
                            chatStarted={chatId !== ""}
                            selectedTextForQuery={selectedTextForQuery}
                            setSelectedTextForQuery={setSelectedTextForQuery}
                            ref={inputRef}
                            chatId={chatId}
                            sendMessage={sendMessageToAi}
                        />
                    </div>
                </div>
            </div>
        </ChatContext.Provider>
    );
}
"use client";

import React, {
  useState,
  useEffect,
  useCallback,
  Dispatch,
  SetStateAction,
} from "react";
import Image from "next/image";
import {
  LoaderCircleIcon,
  MicIcon,
  Paperclip,
  Send,
  X,
} from "lucide-react";
import debounce from "lodash.debounce";
import useAudioRecorder from "../VoiceInput/Index";
import { FileUpload } from "@/components/ui/file-upload";
import { useSendMessageMutation } from "@/state/Api/group/api";
import {
  useUpdateStopTypingMutation,
  useUpdateTypingMutation,
} from "@/state/Api/user/api";
import TextArrowIcon from "@/components/Icons/TextArrow";
import { messageType } from "@/lib/utils";

// Set backend URL from environment variable
const Backend_url = process.env.NEXT_PUBLIC_BACKEND_URL;

// ---------------------------- COMPONENT ----------------------------

interface ChatInputProps {
  senderId: string;
  groupId: string;
  setSendingMessage: Dispatch<SetStateAction<boolean>>;
  setSelectedMessage: Dispatch<SetStateAction<messageType | null>>;
  sendingMessage: boolean;
  selectedMessage: messageType | null
}

const ChatInput: React.FC<ChatInputProps> = ({
  senderId,
  groupId,
  setSendingMessage,
  sendingMessage,
  selectedMessage,
  setSelectedMessage
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [text, setText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const {
    isRecording,
    audioFile,
    setAudioFile,
    startRecording,
    stopRecording,
  } = useAudioRecorder();

  const [sendMessage] = useSendMessageMutation();
  const [UpdateTyping] = useUpdateTypingMutation();
  const [UpdateStopTyping] = useUpdateStopTypingMutation();

  // ---------------------- Debounced Typing Logic ----------------------

  const debouncedStartTyping = useCallback(
    debounce(() => {
      UpdateTyping({ userId: senderId, groupId });
    }, 300),
    [senderId, groupId]
  );

  const debouncedStopTyping = useCallback(
    debounce(() => {
      UpdateStopTyping({ userId: senderId, groupId });
    }, 1000),
    [senderId, groupId]
  );

  useEffect(() => {
    return () => {
      debouncedStartTyping.cancel();
      debouncedStopTyping.cancel();
    };
  }, [debouncedStartTyping, debouncedStopTyping]);

  // ---------------------- Handlers ----------------------

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setText(value);
    debouncedStartTyping();
    debouncedStopTyping();
  };

  // Escape message text to make it GraphQL-safe
  const escapeForGraphQL = (str: string): string =>
    str.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");

  // Handle send message (text + attachments)
  const handleSend = async () => {
    if (!text.trim() && files.length === 0 && !audioFile) return;
    console.log("hello")
    // Clear inputs
    setText("");
    setFiles([]);
    setAudioFile(null);
    setSendingMessage(true);
    setSelectedMessage(null);
    try {
      let attachments = [];
      
      // Upload files (if any)
      if (files.length > 0 || audioFile) {
        const formData = new FormData();
        files.forEach((file) => formData.append("files", file));
        if (audioFile) formData.append("files", audioFile);
        formData.append("userId", senderId);
        formData.append("groupId", groupId);

        const response = await fetch(`${Backend_url}/upload`, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });

        const data = await response.json();
        if (!data?.attachmentsArray) {
          console.error("Invalid attachment response", data);
          return;
        }

        attachments = data.attachmentsArray;
      }
      
      // Send message
      await sendMessage({
        senderId,
        groupId,
        ReplyOf:selectedMessage?._id || null,
        type: "text",
        content: escapeForGraphQL(text),
        attachments,
      })
      .unwrap()
      .then(console.log)
      .catch(console.log);

    } catch (error) {
      console.error("Send message failed:", error);
    } finally {
      setSendingMessage(false);
    }
  };

  // ---------------------- JSX ----------------------

  return (
    <div className="flex flex-col items-center gap-1 md:gap-3 w-full mx-10 md:mx-15 lg:mx-20 max-w-3xl">

      {/* File Upload Overlay */}
      <div
        className={`absolute w-full h-full top-0 left-0 flex items-center justify-center ${isOpen && "hidden"
          }`}
      >
        <FileUpload
          files={files}
          setFiles={setFiles}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />
      </div>

      {/* Voice Message Preview */}
      {audioFile && (
        <div className="w-fit max-w-2xl z-30 px-3 py-2 rounded-xl bg-accent-foreground dark:accent shadow flex items-center gap-3">
          <audio
            controls
            src={URL.createObjectURL(audioFile)}
            className="h-8 w-48 dark:[&>::-webkit-media-controls-panel]:bg-transparent 
              [&>::-webkit-media-controls-panel]:bg-neutral-900"
          />
          <span className="text-sm dark:text-black text-white">Voice Message</span>
        </div>
      )}
      {
        selectedMessage?.content && selectedMessage?.content.trim() && (
          <div className="relative w-full mt-3 p-3 rounded-xl bg-accent dark:bg-neutral-700 dark:text-white flex items-start gap-3">
            {/* Reply button */}
            <button className="ml-2 flex items-center justify-center text-primary hover:scale-110 transition">
              <TextArrowIcon className="h-5 w-5" />
            </button>

            {/* Left side: user avatar */}
            <img
              src={selectedMessage?.sender?.profileImageUrl || "/default-avatar.png"}
              alt={selectedMessage?.sender?.username || "User"}
              className="h-8 w-8 rounded-full object-cover"
            />

            {/* Middle section: user info + message */}
            <div className="flex flex-col flex-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold truncate">
                  {selectedMessage?.sender?.username || "Unknown User"}
                </span>
                <button onClick={()=>setSelectedMessage(null)} className="p-1 rounded-full hover:bg-muted">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <span className="line-clamp-2 text-sm opacity-80">
                {selectedMessage.content}
              </span>
            </div>
          </div>
        )
      }

      {/* Input Area */}
      <div className="flex w-full items-center gap-1 md:gap-3">
        <div className="z-40 bg-accent w-full py-2 dark:bg-accent-foreground flex flex-col justify-center items-center rounded-2xl gap-2 border">
          <div className="flex w-full items-center px-2 rounded-full">
            {/* Message or Recording */}
            <div className="w-full flex">
              {isRecording ? (
                <div className="w-full max-h-[40px] overflow-hidden flex items-center">
                  <Image
                    width={100}
                    height={100}
                    src="/voice1.gif"
                    alt="Recording"
                    className="w-[200px] h-[54px]"
                  />
                </div>
              ) : (
                <input
                  value={text}
                  onChange={handleTextChange}
                  placeholder="Type a message..."
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      e.stopPropagation();
                      handleSend();
                    }
                  }}
                  className="w-full px-2 py-1 forced-color-adjust-none dark:text-black border-none outline-none"
                />
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex w-fit h-fit pb-1">
              <div className="flex gap-1.5 items-center">
                {/* Attachment Button */}
                <button
                  className="cursor-pointer text-black"
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <Paperclip className="size-5" />
                </button>

                {/* Voice Recording Button */}
                <button
                  onClick={() =>
                    isRecording ? stopRecording() : startRecording()
                  }
                  className="text-black"
                >
                  <MicIcon
                    className={`size-5 ${isRecording ? "text-blue-400" : ""}`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Send Button */}
        <button
          className="cursor-pointer z-40"
          onClick={handleSend}
          disabled={sendingMessage}
        >
          <div className="rounded-xl bg-black dark:bg-white p-3 flex overflow-hidden items-center justify-center">
            {sendingMessage ? (
              <LoaderCircleIcon className="text-white dark:text-black animate-spin" />
            ) : (
              <Send className="text-white dark:text-black size-6" />
            )}
          </div>
        </button>
      </div>
    </div>
  );
};

export default ChatInput;

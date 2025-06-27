import { LoaderCircleIcon, MicIcon, Paperclip, Send } from "lucide-react";
import Image from "next/image";
import React, { useState, useEffect, useCallback, Dispatch, SetStateAction } from "react";
import useAudioRecorder from "../VoiceInput/Index";
import debounce from 'lodash.debounce';
import { useSendMessageMutation } from "@/state/Api/group/api";
import { useUpdateStopTypingMutation, useUpdateTypingMutation } from "@/state/Api/user/api";
import { FileUpload } from "@/components/ui/file-upload";

const Backend_url = process.env.NEXT_PUBLIC_BACKEND_URL
const ChatInput = ({ senderId, groupId, setSendingMessage, sendingMessage }: {
    senderId: string,
    groupId: string,
    setSendingMessage: Dispatch<SetStateAction<boolean>>
    sendingMessage: boolean
}) => {
    const [isOpen, setIsOpen] = useState<boolean>(true);
    const { isRecording, audioFile, setAudioFile, startRecording, stopRecording } = useAudioRecorder();
    const [text, setText] = useState("");
    const [files, setFiles] = useState<File[]>([]);
    const [sendMessage] = useSendMessageMutation()
    const [UpdateTyping] = useUpdateTypingMutation()
    const [UpdateStopTyping] = useUpdateStopTypingMutation()

    const debouncedStartTyping = useCallback(

        debounce(() => {
            UpdateTyping({ userId: senderId, groupId: groupId })
        }, 300),
        [senderId, groupId]
    );

    const debouncedStopTyping = useCallback(
        debounce(() => {
            UpdateStopTyping({ userId: senderId, groupId })
        }, 1000), // Trigger "stop typing" after 1s of inactivity
        [senderId, groupId]
    );

    useEffect(() => {
        return () => {
            debouncedStartTyping.cancel();
            debouncedStopTyping.cancel();
        };
    }, [debouncedStartTyping, debouncedStopTyping]);

    // Handle text change
    const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setText(value);
        debouncedStartTyping();
        debouncedStopTyping();
    };

    // Utility to escape for GraphQL-safe string
    function escapeForGraphQL(str: string): string {
        return str
            .replace(/\\/g, '\\\\') // backslashes
            .replace(/"/g, '\\"')   // double quotes
            .replace(/\n/g, '\\n'); // line breaks
    }

    // Handle send
    const handleSend = async () => {
        setSendingMessage(true);

        try {
            let attachments = [];

            // Upload attachments if needed
            if (files.length > 0 || audioFile) {
                const formdata = new FormData();
                files.forEach((file) => formdata.append('files', file));
                if (audioFile) formdata.append('files', audioFile);
                formdata.append('userId', senderId);
                formdata.append('groupId', groupId);

                const response = await fetch(`${Backend_url}/upload`, {
                    method: 'POST',
                    body: formdata,
                    headers: { Accept: 'application/json' }
                });

                const data = await response.json();
                if (!data?.attachmentsArray) {
                    console.error("Invalid attachment response", data);
                    return;
                }
                attachments = data.attachmentsArray;
            }

            // Send text + attachments
            if (text || attachments.length > 0) {
                const escapedText = escapeForGraphQL(text);
                await sendMessage({
                    senderId,
                    groupId,
                    type: "text",
                    content: escapedText,
                    attachments
                });
            }

            setText('');
            setFiles([]);
            setAudioFile(null);
        } catch (error) {
            console.error("Send message failed:", error);
        } finally {
            setSendingMessage(false);
        }
    };


    return (
        <div className="flex flex-col items-center gap-1 md:gap-3 w-full mx-10 md:mx-15 lg:mx-20 max-w-3xl">
            <div className={`absolute w-full h-full top-0 left-0 flex items-center justify-center ${isOpen && "hidden"} `}>
                <FileUpload files={files} setFiles={setFiles} isOpen={isOpen} setIsOpen={setIsOpen} />
            </div>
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

            <div className="flex w-full items-center gap-1 md:gap-3">
                <div className="z-40 bg-accent w-full py-2 dark:bg-accent-foreground flex flex-col justify-center items-center rounded-2xl  gap-2 border">

                    {/* handle input */}
                    <div className="flex w-full items-center px-2 rounded-full">
                        {/* text input */}
                        <div className="w-full flex ">
                            {
                                (isRecording) ? (
                                    <div className="w-full max-h-[40px] overflow-hidden flex items-center">
                                        <Image width={100} height={100} src="/voice1.gif" alt="" className="w-[200px] h-[54px] " />
                                    </div>
                                )
                                    : (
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
                                    )
                            }
                        </div>
                        {/* buttons */}
                        <div className="flex w-fit h-fit pb-1">
                            <div className="flex justify-between w-full gap-3">
                                <div className="flex gap-1.5 items-center ">
                                    {/* File Input Button */}
                                    <button
                                        className="cursor-pointer text-black"
                                        onClick={() => setIsOpen(!isOpen)}
                                    >
                                        <Paperclip className="size-5" />
                                    </button>
                                    {/* Record Voice Message */}
                                    <button onClick={() => {
                                        if (!isRecording) {
                                            startRecording()
                                        }
                                        else {
                                            stopRecording()
                                        }
                                    }}
                                        className="text-black"
                                    >
                                        <MicIcon className={`size-5 ${isRecording ? 'text-blue-400' : ''}`} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <button
                    className=" cursor-pointer z-40"
                    onClick={handleSend}
                    disabled={sendingMessage}
                >
                    <div className=" rounded-xl bg-black dark:bg-white p-3 flex overflow-hidden items-center justify-center">
                        {
                            sendingMessage ? (
                                <LoaderCircleIcon className="object-contain text-white dark:text-black animate-spin" />
                            ) : (
                                <Send className="text-white dark:text-black size-6 rounded-full" />
                            )
                        }
                    </div>
                </button>
            </div>
        </div>
    );
};

export default ChatInput;

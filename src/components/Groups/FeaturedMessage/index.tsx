import React, { useState, useEffect } from 'react'
import {
    ContextMenu,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuSeparator,
    ContextMenuTrigger
} from "@/components/ui/context-menu";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
} from "@/components/ui/dropdown-menu";
import { Copy, Reply, Trash2, Edit, Smile } from "lucide-react";
import MessageComp from "@/components/Groups/Message/Index";
import { messageType } from '@/lib/utils';

function handleDelete() {
    console.log(`Deleted message`);
}

function handleEdit() {
    console.log(`Editing message`);
}

function handleReact() {
    console.log(`Reacted to `);
}

const WrappedMessage = ({ msg, position, userId, selectMessage }: {
    msg: messageType;
    userId: string;
    position: 'top' | 'middle' | 'bottom';
    selectMessage: (msg: messageType) => void
}) => {
    const [showEmojis, setShowEmojis] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const emojis = ["👍", "❤️", "😂", "🔥", "😮"];

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const MenuItems = () => (
        <>
            <ContextMenuItem onClick={() => navigator.clipboard.writeText(msg.content || "this message does not have content")}>
                <Copy className="mr-2 h-4 w-4" /> Copy
            </ContextMenuItem>
            {
                msg.sender?._id !== userId && msg.content?.trim() && (
                    <ContextMenuItem onClick={() => selectMessage(msg)}>
                        <Reply className="mr-2 h-4 w-4" /> Reply
                    </ContextMenuItem>
                )
            }
            <ContextMenuItem onClick={handleEdit}>
                <Edit className="mr-2 h-4 w-4" /> Edit
            </ContextMenuItem>
            <ContextMenuItem onClick={(e) => {
                e.preventDefault();
                setShowEmojis(!showEmojis);
            }}>
                <Smile className="mr-2 h-4 w-4" /> React
            </ContextMenuItem>

            {showEmojis && (
                <div className="flex gap-2 px-3 py-2">
                    {emojis.map((emoji) => (
                        <button
                            key={emoji}
                            onClick={(e) => {
                                e.preventDefault();
                                handleReact();
                                setShowEmojis(false);
                            }}
                            className="text-lg hover:scale-110 transition"
                        >
                            {emoji}
                        </button>
                    ))}
                </div>
            )}

            <ContextMenuSeparator />
            <ContextMenuItem onClick={handleDelete} className="text-red-600 focus:text-red-600">
                <Trash2 className="mr-2 h-4 w-4" /> Delete
            </ContextMenuItem>
        </>
    );

    return isMobile ? (
        // 📱 Mobile → DropdownMenu
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <MessageComp
                    message={msg}
                    userMessage={msg.sender?._id === userId}
                    message_location={position}
                />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-48 rounded-xl shadow-lg">
                <MenuItems />
            </DropdownMenuContent>
        </DropdownMenu>
    ) : (
        // 🖥️ Desktop → ContextMenu
        <ContextMenu>
            <ContextMenuTrigger>
                <MessageComp
                    message={msg}
                    userMessage={msg.sender?._id === userId}
                    message_location={position}
                />
            </ContextMenuTrigger>
            <ContextMenuContent className="w-48 rounded-xl shadow-lg">
                <MenuItems />
            </ContextMenuContent>
        </ContextMenu>
    );
}

export default WrappedMessage;

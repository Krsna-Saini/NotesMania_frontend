import React from 'react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ThumbsUp, ThumbsDown, MessageSquare, Trash2, MoreHorizontal, Flag, Bookmark, Trash } from 'lucide-react';

interface CommentActionsProps {
    likes: number;
    dislikes: number;
    onEdit: () => void;
    onUpvote: () => void;
    onDownvote: () => void;
    onReplyToggle: () => void;
    onDelete?: () => void;
    isOwnComment?: boolean;
    showReplyInput: boolean;
    depth: number
}

// Utility function to format numbers like 1.1k, 2M, etc.
const formatNumber = (num: number) => {
    if (Math.abs(num) >= 1_000_000) return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (Math.abs(num) >= 1_000) return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'k';
    return num.toString();
};

const MAX_DEPTH = 3

export default function CommentActions({
    likes,
    dislikes,
    onUpvote,
    onDownvote,
    onReplyToggle,
    onDelete,
    onEdit,
    depth = 1,
    isOwnComment = false,
    showReplyInput,
}: CommentActionsProps) {
    const netVotes = likes - dislikes;

    return (
        <div className="flex items-center space-x-2 text-sm text-gray-600 mt-2">
            {/* Combined Voting Section */}
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className="flex items-center space-x-1">
                        <button
                            className="p-1 cursor-pointer"
                            onClick={onUpvote}
                        >
                            <ThumbsUp className="w-4 h-4" />
                        </button>

                        <span className="text-sm font-medium">
                            {formatNumber(netVotes)}
                        </span>

                        <button
                            className="p-1 cursor-pointer"
                            onClick={onDownvote}
                        >
                            <ThumbsDown className="w-4 h-4" />
                        </button>
                    </div>
                </TooltipTrigger>
                <TooltipContent>
                    <div className="text-sm space-y-1">
                        <div>👍 Likes: {formatNumber(likes)}</div>
                        <div>👎 Dislikes: {formatNumber(dislikes)}</div>
                        <div>🧮 Net: {formatNumber(netVotes)}</div>
                    </div>
                </TooltipContent>
            </Tooltip>

            {/* Reply */}
            {
                depth != MAX_DEPTH && (
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button variant="ghost" size="sm" className="flex items-center space-x-1" onClick={onReplyToggle}>
                                <MessageSquare className="w-4 h-4" />
                                <span>{showReplyInput ? 'Cancel' : 'Reply'}</span>
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>{showReplyInput ? 'Cancel reply' : 'Reply to comment'}</TooltipContent>
                    </Tooltip>
                )
            }

            {/* Edit (if own comment) */}
            {
                isOwnComment && (
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button variant="ghost" size="sm" className="flex items-center space-x-1 " onClick={onEdit}>
                                <Bookmark className="w-4 h-4" />
                                <span>Edit</span>
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>Edit comment</TooltipContent>
                    </Tooltip>
                )
            }

            {/* Delete (if own comment) */}
            {isOwnComment && onDelete && (
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="sm" className="flex items-center space-x-1 text-red-600" onClick={onDelete}>
                            <Trash2 className="w-4 h-4" />
                            <span>Delete</span>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Delete comment</TooltipContent>
                </Tooltip>
            )}

            {/* More actions */}
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="sm" className="p-2">
                        <MoreHorizontal className="w-4 h-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <div className="flex flex-col text-sm space-y-1">
                        {
                            isOwnComment && (
                                <button className="flex items-center space-x-1 hover:underline text-red-600">
                                    <Trash className="w-3 h-3" />
                                    <span>Delete</span>
                                </button>
                            )
                        }
                        {
                            !isOwnComment && (
                                <button className="flex items-center space-x-1 hover:underline text-red-600">
                                    <Flag className="w-3 h-3" />
                                    <span>Report</span>
                                </button>
                            )
                        }
                    </div>
                </TooltipContent>
            </Tooltip>
        </div>
    );
}

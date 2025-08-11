"use client";

import { IComment } from "@/lib/utils";
import { useGetCommentsQuery } from "@/state/Api/blog";
import { Comment } from "../RenderComment/comment-section";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { ArrowUpDown, ChevronDown } from "lucide-react";

const CommentSection = ({ blogId }: { blogId: string }) => {
  const { data, error } = useGetCommentsQuery(blogId);
  const comments = data?.data?.getComments || [];
  const [localComments, setLocalComments] = useState<IComment[]>([]);

  // Update local state when API data changes
  useEffect(() => {
    setLocalComments(comments);
  }, [comments]);

  // Sorting functions
  const sortAccordingUpvotes = () => {
    setLocalComments((prev) =>
      [...prev].sort((a, b) => b.likes.length - a.likes.length)
    );
  };

  const sortAccordingDate = () => {
    setLocalComments((prev) =>
      [...prev].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    );
  };

  console.log(data, error);

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between">
        <h3 className="md:text-2xl text-lg flex items-center gap-2 font-semibold mb-4 text-gray-900 dark:text-white">
          Comments
          <span className="p-0.5 px-2.5 text-white text-xs font-semibold rounded-full bg-pink-400">
            {comments.length}
          </span>
        </h3>

        {/* Sorting Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-1">
              <ArrowUpDown className="h-4 w-4" />
              Sort By
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={sortAccordingDate}>
              Newest First
            </DropdownMenuItem>
            <DropdownMenuItem onClick={sortAccordingUpvotes}>
              Most Upvoted
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {comments.length === 0 && (
        <p className="text-sm text-gray-500">No comments yet.</p>
      )}

      <div className="space-y-3">
        {localComments.map((comment: IComment) => (
          <Comment blogId={blogId} key={comment._id} comment={comment} />
        ))}
      </div>
    </div>
  );
};

export default CommentSection;

import { useHandleLikeMutation, useHandleDeslikeMutation } from '@/state/Api/blog';
import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { useAddReplyMutation } from '@/state/Api/blog';
import { useSelector } from 'react-redux';
import { themeStatetype } from '@/state/Global';
import { IComment } from '@/lib/utils';
import CommentActions from '../comment-action-props';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Clock, Minus, Plus } from 'lucide-react';


const MAX_DEPTH = 3


export const Comment = ({ hidden = false, blogId, comment, depth = 1 }: { hidden?: boolean, blogId: string, comment: IComment, depth?: number }) => {


  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [localReplies, setLocalReplies] = useState<IComment[]>(comment.replies || []);
  const [localLikes, setLocalLikes] = useState<string[]>(comment.likes || []);
  const [localDislikes, setLocalDislikes] = useState<string[]>(comment.dislikes || []);
  const [hideReplies, setHideReplies] = useState(false);
  const userId = useSelector((state: { global: themeStatetype }) => state.global.user.id)
  const userdata = useSelector((state: { global: themeStatetype }) => state.global.user)
  const hasLiked = localLikes.includes(userId);
  const hasDisliked = localDislikes.includes(userId);

  const [handleLike] = useHandleLikeMutation();
  const [replyToComment] = useAddReplyMutation();
  const [handleDislike] = useHandleDeslikeMutation();

  const onUpvote = () => {
    // Save previous state for rollback
    const prevLikes = [...localLikes];
    const prevDislikes = [...localDislikes];

    // Optimistic update
    setLocalDislikes((prev) => prev.filter(id => id !== userId));
    setLocalLikes((prev) => prev.includes(userId) ? prev : [...prev, userId]);

    handleLike({ userId, commentId: comment._id })
      .unwrap()
      .then((data) => {
        if (data?.data?.errors) {
          console.error("Downvote failed:");
          // Rollback to previous state
          setLocalLikes(prevLikes);
          setLocalDislikes(prevDislikes);
        }
        // handle success if needed
      })
      .catch((err) => {
        console.error("Upvote failed:", err);
        // Rollback to previous state
        setLocalLikes(prevLikes);
        setLocalDislikes(prevDislikes);
      });
  };

  const onDownvote = () => {
    // Save previous state for rollback
    const prevLikes = [...localLikes];
    const prevDislikes = [...localDislikes];

    // Optimistic update
    setLocalLikes((prev) => prev.filter(id => id !== userId));
    setLocalDislikes((prev) => prev.includes(userId) ? prev : [...prev, userId]);

    handleDislike({ userId, commentId: comment._id })
      .unwrap()
      .then((data) => {
        if (data?.data?.errors) {
          console.error("Downvote failed:");
          // Rollback to previous state
          setLocalLikes(prevLikes);
          setLocalDislikes(prevDislikes);
        }
        // handle success if needed
      })
      .catch((err) => {
        console.error("Downvote failed:", err);
        // Rollback to previous state
        setLocalLikes(prevLikes);
        setLocalDislikes(prevDislikes);
      });
  };


  const renderReplies = (replies: IComment[]) => {
    if (depth >= MAX_DEPTH) return null;
    return replies.map((reply, index) => {
      const isLastReply = index === replies.length - 1;
      return (
        <div key={reply._id} className="relative">
          {
            isLastReply && (
              <div className='absolute h-full w-0.5 bg-white dark:bg-black -left-2.5 top-0'>

              </div>
            )
          }
          <div className='h-6 w-9 -left-2.5 rounded-b-2xl border-gray-300 dark:border-gray-600 absolute border-l-2 border-b-2'></div>
          <Comment hidden={hideReplies} blogId={blogId} comment={reply} depth={depth + 1} />
        </div>
      )
    });
  };

  const handleAddReply = () => {
    if (!replyText.trim()) return;

    const prevReplies = [...localReplies];

    const tempReply: IComment = {
      _id: `temp-${Date.now()}`,
      comment: replyText,
      likes: [],
      dislikes: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      user: {
        _id: userId,
        username: userdata.username,
        email: userdata.email,
        profileImageUrl: userdata.profileImageUrl
      },
      replies: [],
      isPending: true
    };

    // Optimistic update
    setLocalReplies([tempReply,...prevReplies]);
    setReplyText('');
    setShowReplyInput(false);

    replyToComment({ blogId, commentId: comment._id, userId, reply: replyText })
      .unwrap()
      .then((data) => {
        if (data?.data?.errors) {
          console.error("Reply failed due to GraphQL errors");
          setLocalReplies(prevReplies); // rollback
          return;
        }
        const newReply = { ...tempReply, isPending: false };
        setLocalReplies([newReply,...prevReplies]);
      })
      .catch((err) => {
        console.error("Reply failed:", err);
        setLocalReplies(prevReplies); // rollback
      });
  };



  return (
    <div className={` ${hidden && "hidden"} relative flex space-x-3 p-3 group`}>
      {/* Content */}
      <div className="flex-1">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 md:size-8 rounded-full overflow-hidden bg-gray-200">
            {comment.user.profileImageUrl ? (
              <img
                src={comment.user.profileImageUrl}
                alt={comment.user.username}
                width={24}
                height={24}
                className="object-cover md:size-8"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-gray-500">
                {comment.user.username[0].toUpperCase()}
              </div>
            )}
          </div>
          <span className="text-sm truncate font-semibold text-gray-800 dark:text-gray-100">
            {comment.user.username}
          </span>
          <span className="text-xs text-gray-500 truncate">
            • {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
          </span>
          <span>
            {comment.isPending && (
              <div className="absolute -top-2 -left-2 flex items-center bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 px-2 py-0.5 rounded-full shadow-sm">
                <Clock size={14} className="mr-1 animate-spin-slow" />
                <span className="text-xs">Pending</span>
              </div>
            )}
          </span>
        </div>
        <div className={` flex gap-2`}>
          {
            localReplies.length ? (
              <div className='border-r-2 border-gray-300 dark:border-gray-600 min-w-3.5' />
            ) :
              <div className='min-w-3.5' />
          }
          <div className='w-full'>
            <div className='relative'>
              <div
                className="prose prose-sm dark:prose-invert mt-2 text-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: comment.comment }}
              />
              {
                localReplies.length > 0 && (
                  <div
                    className={`
                      absolute  bg-accent z-20 cursor-pointer rounded-full transition-all duration-500
                      ${hideReplies ? "-bottom-7 -left-0.5" : "-bottom-4 -left-4.5"}
                      `}
                  >
                    <div onClick={() => setHideReplies(!hideReplies)} className='p-0.5 rounded-full'>
                      {
                        hideReplies ?
                          <Plus size={16} />
                          :
                          <Minus size={16} />
                      }
                    </div>
                  </div>
                )
              }

              <CommentActions
                depth={depth}
                onEdit={() => { }}
                onDownvote={onDownvote}
                onUpvote={onUpvote}
                isOwnComment={comment.user._id === userId}
                likes={localLikes}
                dislikes={localDislikes}
                showReplyInput={showReplyInput}
                onReplyToggle={() => setShowReplyInput(!showReplyInput)}
                hasLiked={hasLiked}
                hasDisliked={hasDisliked}
              />
            </div>
            {showReplyInput && depth !== MAX_DEPTH && (
              <div className="mt-3 space-y-2 max-w-2xl">
                <Textarea
                  rows={3}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write your reply..."
                  className="w-full text-sm"
                />
                <div className="flex justify-end">
                  <Button
                    size="sm"
                    onClick={handleAddReply}
                    className="text-xs"
                  >
                    Post Reply
                  </Button>
                </div>
              </div>
            )}


            {localReplies.length > 0 && (
              <div className="mt-3">
                {renderReplies(localReplies)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};



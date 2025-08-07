import { useGetCommentsQuery, useHandleLikeMutation, useHandleDeslikeMutation } from '@/state/Api/blog';
import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { useAddReplyMutation } from '@/state/Api/blog';
import { useSelector } from 'react-redux';
import { themeStatetype } from '@/state/Global';
import { IComment } from '@/lib/utils';
import CommentActions from '../comment-action-props';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
const MAX_DEPTH = 3
const Comment = ({ blogId, comment, depth = 1 }: { blogId: string, comment: IComment, depth?: number }) => {
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [localLikes, setLocalLikes] = useState<string[]>(comment.likes || []);
  const [localDislikes, setLocalDislikes] = useState<string[]>(comment.dislikes || []);



  const [replyToComment] = useAddReplyMutation();
  const userId = useSelector((state: { global: themeStatetype }) => state.global.user.id)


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
          <Comment blogId={blogId} comment={reply} depth={depth + 1} />
        </div>
      )
    });
  };

  const hasLiked = localLikes.includes(userId);
  const hasDisliked = localDislikes.includes(userId);
  console.log(hasLiked,hasDisliked);
  const [handleLike] = useHandleLikeMutation();
  const [handleDislike] = useHandleDeslikeMutation();
  const onUpvote = () => {
    handleLike({
      userId,
      commentId: comment._id
    })
      .unwrap()
      .then(() => {
        // Remove from dislikes if present
        setLocalDislikes((prev) => prev.filter(id => id !== userId));
        // Add to likes if not already present
        setLocalLikes((prev) => prev.includes(userId) ? prev : [...prev, userId]);
      })
      .catch(console.log);
  };

  const onDownvote = () => {
    handleDislike({
      userId,
      commentId: comment._id
    })
      .unwrap()
      .then((data) => {
        console.log(data)
        // Remove from likes if present
        setLocalLikes((prev) => prev.filter(id => id !== userId));
        // Add to dislikes if not already present
        setLocalDislikes((prev) => prev.includes(userId) ? prev : [...prev, userId]);
      })
      .catch(console.log);
  };

  const handleAddReply = () => {
    if (!replyText.trim()) return;
    replyToComment({ blogId, commentId: comment._id, userId, reply: replyText })
      .unwrap()
      .then(console.log)
      .catch(console.log)
    setReplyText('');
    setShowReplyInput(false);
  };

  return (
    <div className="relative flex space-x-3 p-3 group">
      {/* Content */}
      <div className="flex-1">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-full overflow-hidden bg-gray-200">
            {comment.user.profileImageUrl ? (
              <img
                src={comment.user.profileImageUrl}
                alt={comment.user.username}
                width={24}
                height={24}
                className="object-cover"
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
        </div>
        <div className='flex gap-2'>
          {
            comment?.replies && comment?.replies.length ? (
              <div className='border-r-2 border-gray-300 dark:border-gray-600 min-w-3.5' />
            ) :
              <div className='min-w-3.5' />
          }
          <div className='w-full'>
            <div
              className="prose prose-sm dark:prose-invert mt-2 text-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: comment.comment }}
            />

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


            {comment.replies && comment.replies.length > 0 && (
              <div className="mt-3">
                {renderReplies(comment.replies)}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

const CommentSection = ({ blogId }: { blogId: string }) => {
  const { data, error } = useGetCommentsQuery(blogId);
  const comments = data?.data?.getComments || [];
  console.log(data, error)
  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Comments</h3>
      {comments.length === 0 && <p className="text-sm text-gray-500">No comments yet.</p>}
      <div className="space-y-3">
        {comments.map((comment: IComment) => (
          <Comment blogId={blogId} key={comment._id} comment={comment} />
        ))}
      </div>
    </div>
  );
};

export default CommentSection;

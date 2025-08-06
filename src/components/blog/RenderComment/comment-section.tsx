import { useGetCommentsQuery } from '@/state/Api/blog';
import React, { useState } from 'react';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { useAddReplyMutation } from '@/state/Api/blog';
import { useSelector } from 'react-redux';
import { themeStatetype } from '@/state/Global';
import { IComment } from '@/lib/utils';
const MAX_DEPTH = 3
const Comment = ({blogId, comment, depth = 1 }: {blogId:string, comment: IComment, depth?: number }) => {
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [replyToComment] = useAddReplyMutation();
  const userId = useSelector((state: { global: themeStatetype }) => state.global.user.id)
  const renderReplies = (replies: IComment[]) => {
    if (depth >= MAX_DEPTH) return null;
    return replies.map((reply) => (
      <div key={reply._id} className="relative">
        {/* Connector line from parent to child */}
        <div className='h-6 w-9 -left-2.5 rounded-b-2xl border-gray-300 dark:border-gray-600 absolute border-l-2 border-b-2'></div>
        <Comment blogId={blogId} comment={reply} depth={depth+1}/>
      </div>
    ));
  };


  const handleAddReply = () => {
    if (!replyText.trim()) return;
    console.log('Replying to', comment._id, 'with:', replyText);
    // TODO: Call API to add reply here
    replyToComment({blogId, commentId: comment._id, userId, reply: replyText })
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
              <Image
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
          <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">
            {comment.user.username}
          </span>
          <span className="text-xs text-gray-500">
            • {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
          </span>
        </div>
        <div className='flex gap-2'>
          {
            comment?.replies && comment?.replies.length ? (
              <div className='border-r-2 border-gray-300 dark:border-gray-600 w-3.5'>

              </div>
            ) :
              <></>
          }

          <div>
            <div
              className="prose prose-sm dark:prose-invert mt-2 text-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: comment.comment }}
            />
            {
              depth != MAX_DEPTH && (
                <div className="flex space-x-4 text-xs mt-2 text-gray-500">
                  <button onClick={() => setShowReplyInput((prev) => !prev)} className="hover:underline">
                    {showReplyInput ? 'Cancel' : 'Reply'}
                  </button>
                  <button className="hover:underline">Share</button>
                  <button className="hover:underline">Award</button>
                  <button className="hover:underline">•••</button>
                </div>
              )
            }

            {showReplyInput && depth != MAX_DEPTH && (
              <div className="mt-2">
                <textarea
                  className="w-full p-2 border rounded-md text-sm resize-none dark:bg-gray-800 dark:text-white"
                  rows={2}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write your reply..."
                />
                <button
                  className="mt-1 px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
                  onClick={handleAddReply}
                >
                  Post Reply
                </button>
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
  const { data } = useGetCommentsQuery(blogId);
  const comments = data?.data?.getComments || [];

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

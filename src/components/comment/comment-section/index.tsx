import { IComment } from "@/lib/utils";
import { useGetCommentsQuery } from "@/state/Api/blog";
import { Comment } from "../RenderComment/comment-section";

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
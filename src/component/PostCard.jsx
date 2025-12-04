import { useState } from "react";
import { Heart, MessageCircle, MoreHorizontal, Send } from "lucide-react";
import { toggleLikePost, addCommentToPost } from "../auth/post";

const PostCard = ({ post, user }) => {
  const [liked, setLiked] = useState(post.likes?.includes(user.id) || false);
  const [likeCount, setLikeCount] = useState(post.likes?.length || 0);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState(post.comments || []);

  const handleLike = async () => {
    // Optimistic UI update
    const isLiking = !liked;
    setLiked(isLiking);
    setLikeCount((prev) => (isLiking ? prev + 1 : prev - 1));

    // API Call
    await toggleLikePost(post.$id, user.id, post.likes || []);
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newCommentList = await addCommentToPost(
      post.$id,
      user,
      commentText,
      comments
    );
    setComments(newCommentList);
    setCommentText("");
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {post.author_avatar ? (
            <img
              src={post.author_avatar}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
              {post.author_name?.charAt(0)}
            </div>
          )}
          <div>
            <p className="font-semibold text-slate-900">{post.author_name}</p>
            <p className="text-xs text-slate-500">
              {new Date(post.$createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <button className="text-slate-400 hover:text-slate-600">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="px-4 pb-2">
        <p className="text-slate-800 whitespace-pre-wrap">{post.content}</p>
      </div>

      {post.image_url && (
        <div className="mt-2">
          <img
            src={post.image_url}
            alt="Post content"
            className="w-full h-auto max-h-[500px] object-cover bg-slate-50"
          />
        </div>
      )}

      {/* Actions */}
      <div className="px-4 py-3 border-t border-slate-100 flex items-center gap-6">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 text-sm font-medium transition-colors ${
            liked ? "text-red-500" : "text-slate-500 hover:text-slate-700"
          }`}
        >
          <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
          {likeCount > 0 && <span>{likeCount}</span>}
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          {comments.length > 0 && <span>{comments.length}</span>}
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="bg-slate-50 p-4 border-t border-slate-100">
          {/* List */}
          <div className="space-y-4 mb-4">
            {comments.length === 0 && (
              <p className="text-center text-sm text-slate-400">
                No comments yet. Be the first!
              </p>
            )}
            {comments.map((comment) => (
              <div key={comment.comment_id} className="flex gap-2">
                <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm text-sm border border-slate-100 flex-1">
                  <span className="font-bold text-slate-800 block mb-1">
                    {comment.author_name}
                  </span>
                  <span className="text-slate-600">{comment.content}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={handleComment} className="flex gap-2">
            <input
              type="text"
              placeholder="Write a comment..."
              className="flex-1 px-4 py-2 rounded-full border border-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button
              disabled={!commentText.trim()}
              className="bg-emerald-600 text-white p-2 rounded-full hover:bg-emerald-700 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default PostCard;

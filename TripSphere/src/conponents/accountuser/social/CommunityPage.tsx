import { useEffect, useMemo, useState } from "react";
import { Heart, MessageCircle, Send, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { addComment, deleteComment, fetchPostFeed, togglePostLike } from "../../../features/Social/socialApi";
import type { Post } from "../../../types/post";
import Loading from "../../common/Loading";
import Error from "../../common/Error";
import getImageSrc from "../../../utils/getImageSrc";

export default function CommunityPage() {
  const dispatch = useAppDispatch();
  const { posts, loading, error } = useAppSelector((s) => s.social);
  const { user } = useAppSelector((s) => s.userS);
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    dispatch(fetchPostFeed());
  }, [dispatch]);

  const handleLike = (postId: string) => {
    dispatch(togglePostLike(postId));
  };

  const handleAddComment = (postId: string) => {
    const content = commentDrafts[postId]?.trim();
    if (!content) return;
    dispatch(addComment({ postId, content }))
      .unwrap()
      .then(() => {
        setCommentDrafts((prev) => ({ ...prev, [postId]: "" }));
      })
      .catch(() => {});
  };

  const handleDeleteComment = (commentId: string, postId: string) => {
    dispatch(deleteComment({ commentId, postId }));
  };

  const canDeleteComment = (comment: { user?: { _id?: string } }) => {
    if (!user) return false;
    return comment.user?._id === user._id || user.role === "admin";
  };

  const sortedPosts = useMemo<Post[]>(
    () => [...posts].sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")),
    [posts]
  );

  return (
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-slate-950 px-4 pb-16 pt-28 text-white md:px-8">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-8">
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Community Feed</h1>
          <p className="mt-2 text-sm text-slate-300">
            Discover trips and share feedback with the community.
          </p>
        </div>

        {loading ? <Loading /> : null}
        {error ? <Error message={error} onRetry={() => dispatch(fetchPostFeed())} /> : null}

        <div className="space-y-6">
          {sortedPosts.map((post) => {
            const liked = user?._id ? post.likes.includes(user._id) : false;
            return (
              <div
                key={post._id}
                className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-[0_15px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={getImageSrc(post.author?.avatar, "/default-avatar.png")}
                    alt={post.author?.username || "user"}
                    className="h-10 w-10 rounded-full object-cover border border-white/10"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      {post.author?.username || "Traveler"}
                    </p>
                    <p className="text-xs text-slate-400">
                      {post.city?.name ? `City: ${post.city.name}` : "City: —"}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="text-lg font-semibold text-white">{post.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{post.content}</p>
                </div>

                {post.images?.length ? (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {post.images.slice(0, 4).map((img) => (
                      <img
                        key={img}
                        src={getImageSrc(img, "/jpg2.jpg")}
                        alt={post.title}
                        className="h-44 w-full rounded-2xl object-cover border border-white/10"
                      />
                    ))}
                  </div>
                ) : null}

                <div className="mt-5 flex items-center gap-4 text-sm text-slate-300">
                  <button
                    type="button"
                    onClick={() => handleLike(post._id)}
                    className={`inline-flex items-center gap-2 rounded-2xl px-3 py-2 transition ${
                      liked ? "bg-rose-500/20 text-rose-200" : "bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${liked ? "fill-rose-300" : ""}`} />
                    {post.likes.length} Likes
                  </button>
                  <div className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-2">
                    <MessageCircle className="h-4 w-4" />
                    {post.comments?.length || 0} Comments
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <input
                      value={commentDrafts[post._id] || ""}
                      onChange={(e) =>
                        setCommentDrafts((prev) => ({ ...prev, [post._id]: e.target.value }))
                      }
                      placeholder="Write a comment..."
                      className="flex-1 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-2.5 text-sm text-white outline-none focus:ring-2 focus:ring-cyan-400/25"
                    />
                    <button
                      type="button"
                      onClick={() => handleAddComment(post._id)}
                      className="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-4 py-2.5 text-slate-900 text-sm font-semibold"
                    >
                      <Send className="h-4 w-4" />
                      Post
                    </button>
                  </div>

                  <div className="space-y-3">
                    {post.comments?.map((comment) => (
                      <div
                        key={comment._id}
                        className="rounded-2xl border border-white/10 bg-white/5 p-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={getImageSrc(comment.user?.avatar, "/default-avatar.png")}
                              alt={comment.user?.username || "user"}
                              className="h-8 w-8 rounded-full object-cover border border-white/10"
                            />
                            <div>
                              <p className="text-sm font-semibold text-white">
                                {comment.user?.username || "Traveler"}
                              </p>
                              <p className="text-xs text-slate-400">{comment.content}</p>
                            </div>
                          </div>
                          {canDeleteComment(comment) ? (
                            <button
                              type="button"
                              onClick={() => handleDeleteComment(comment._id, post._id)}
                              className="rounded-xl bg-red-500/20 px-2 py-1 text-xs text-red-200"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          ) : null}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

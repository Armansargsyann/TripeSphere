import { createSlice } from "@reduxjs/toolkit";
import type { Post } from "../../types/post";
import { addComment, deleteComment, fetchPostFeed, togglePostLike } from "./socialApi";

type SocialState = {
  posts: Post[];
  loading: boolean;
  error: string | null;
};

const initialState: SocialState = {
  posts: [],
  loading: false,
  error: null,
};

const socialSlice = createSlice({
  name: "social",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPostFeed.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPostFeed.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(fetchPostFeed.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to load feed";
      })
      .addCase(togglePostLike.fulfilled, (state, action) => {
        const { postId, liked, userId } = action.payload;
        const post = state.posts.find((p) => p._id === postId);
        if (!post || !userId) return;
        const already = post.likes.includes(userId);
        if (liked && !already) {
          post.likes.push(userId);
        }
        if (!liked && already) {
          post.likes = post.likes.filter((id) => id !== userId);
        }
      })
      .addCase(addComment.fulfilled, (state, action) => {
        const post = state.posts.find((p) => p._id === action.payload.postId);
        if (post) {
          post.comments = [action.payload.comment, ...(post.comments || [])];
        }
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        const { commentId, postId } = action.payload;
        if (postId) {
          const post = state.posts.find((p) => p._id === postId);
          if (post) {
            post.comments = post.comments.filter((c) => c._id !== commentId);
          }
          return;
        }
        state.posts = state.posts.map((post) => ({
          ...post,
          comments: post.comments.filter((c) => c._id !== commentId),
        }));
      });
  },
});

export default socialSlice.reducer;

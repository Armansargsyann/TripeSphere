import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AxiosError } from "axios";
import { Axios } from "../../configApp/axios-config";
import type { ApiErrorResponse, ApiResponse } from "../../types/ResponseType";
import type { Post } from "../../types/post";
import type { Comment } from "../../types/comment";
import type { RootState } from "../../app/store";

export const fetchPostFeed = createAsyncThunk<
  Post[],
  void,
  { rejectValue: string }
>("social/fetchFeed", async (_, { rejectWithValue }) => {
  try {
    const res = await Axios.get<ApiResponse<Post[]>>("/posts/feed");
    return res.data.payload;
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(
      error.response?.data?.message || "Failed to load feed"
    );
  }
});

export const togglePostLike = createAsyncThunk<
  { postId: string; liked: boolean; userId: string },
  string,
  { rejectValue: string; state: RootState }
>("social/toggleLike", async (postId, { rejectWithValue, getState }) => {
  try {
    const res = await Axios.patch<ApiResponse<void>>(`/posts/${postId}`);
    const message = res.data.message || "";
    const userId = getState().userS.user?._id || "";
    return { postId, liked: /liked/i.test(message), userId };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(
      error.response?.data?.message || "Failed to toggle like"
    );
  }
});

export const addComment = createAsyncThunk<
  { postId: string; comment: Comment },
  { postId: string; content: string },
  { rejectValue: string }
>("social/addComment", async ({ postId, content }, { rejectWithValue }) => {
  try {
    const res = await Axios.post<ApiResponse<Comment>>(`/comment/${postId}`, {
      content,
    });
    return { postId, comment: res.data.payload };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(
      error.response?.data?.message || "Failed to add comment"
    );
  }
});

export const deleteComment = createAsyncThunk<
  { commentId: string; postId?: string },
  { commentId: string; postId?: string },
  { rejectValue: string }
>("social/deleteComment", async ({ commentId, postId }, { rejectWithValue }) => {
  try {
    await Axios.delete(`/comment/${commentId}`);
    return { commentId, postId };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(
      error.response?.data?.message || "Failed to delete comment"
    );
  }
});

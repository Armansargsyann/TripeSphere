import type { Comment } from "./comment";

export type Post = {
  _id: string;
  title: string;
  content: string;
  images: string[];
  likes: string[];
  comments: Comment[];
  author: {
    _id: string;
    username?: string;
    avatar?: string;
  };
  city?: {
    _id: string;
    name?: string;
  };
  createdAt?: string;
};

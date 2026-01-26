export type Comment = {
  _id: string;
  content: string;
  post: string;
  user: {
    _id: string;
    username?: string;
    avatar?: string;
  };
  likes: string[];
  createdAt?: string;
};

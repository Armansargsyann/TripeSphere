import type { IUser } from "./user";



export interface ILoginResponse {
  username: string;
  email: string;
  password: string;
  payload: string;
  message?: string;
  
}

export interface UserState {
  user: IUser | null;
  token: string | null;
  loading: boolean;
  error: string | null | undefined;
  successMessage: string | null;
  searchResults: IUser[];
}


export interface Verifyemail {
  email: string;
  password: string;
  code: string;
}

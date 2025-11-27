export interface SignIn {
    username: string;
token: string;
message?: string;

}   
export interface RegisterData {
  username: string;
  email: string;
  password: string;
  code: string;
}

export interface IUserr {
  username: string;
  password: string;
}
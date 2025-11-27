export interface IUser {
    _id: string;
  username: string;
  email: string;
  emailVerified: boolean;
  role?: string;
  isBlocked: boolean;
  createdAt: string;
  updatedAt: string;
  avatar?: string
}

export interface IdataForUpdatePassword {
oldPassword: string,
newPassword: string
}

export interface UpdateUsername {
  username: string,
  password: string
}


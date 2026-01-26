import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  loginUser,
  registerUser,
  adminKeyCheck,
  getUser,
  updatePassword,
  updateUsername,
  searchUsers,
  verifyEmailforSignup,
  forgotPassword,
  resetPassword,
} from "./UserAPI";

import type { IUser } from "../../types/user";
import type { SignIn } from "../../types/signin";

interface UserState {
  user: IUser | null;        
  auth: SignIn | null;       
  token: string | null;      
  usersFound: IUser[];       

  message: string | null;    
  successMessage: string | null;

  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  user: null,
  auth: null,
  token: null,
  usersFound: [],

  message: null,
  successMessage: null,

  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: "userSlice",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.auth = null;
      state.token = null;
      localStorage.removeItem("Authorization");
    },
    clearUserError: (state) => {
      state.error = null;
    },
    clearUserSuccess: (state) => {
      state.successMessage = null;
    },
  },

  extraReducers: (builder) => {
    
    builder.addCase(loginUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(
      loginUser.fulfilled,
      (state, action: PayloadAction<SignIn>) => {
        state.loading = false;

        state.auth = action.payload;
        state.token = action.payload.token;

        localStorage.setItem("Authorization", action.payload.token);

        
      }
    );

    builder.addCase(loginUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    builder.addCase(registerUser.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    });

    builder.addCase(registerUser.fulfilled, (state, action) => {
      state.loading = false;
      state.successMessage = action.payload;
    });

    builder.addCase(registerUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

   
    builder.addCase(adminKeyCheck.fulfilled, (state, action) => {
      state.loading = false;
      state.successMessage = "Admin key verified!";
      localStorage.setItem("tokenforgotpassword", action.payload);
    });

    builder.addCase(adminKeyCheck.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Admin key check failed";
    });

   
    builder.addCase(getUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(getUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
    });

    builder.addCase(getUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Failed to load user";
    });

      builder.addCase(updatePassword.fulfilled, (state) => {
      state.loading = false;
      state.successMessage = "Password updated!";
    });

    builder.addCase(updatePassword.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Failed to update password";
    });

    
    builder.addCase(updateUsername.fulfilled, (state) => {
      state.loading = false;
      state.successMessage = "Username updated!";
    });

    builder.addCase(updateUsername.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Failed to update username";
    });

   
    builder.addCase(searchUsers.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.usersFound = [];
    });

    builder.addCase(searchUsers.fulfilled, (state, action) => {
      state.loading = false;
      state.usersFound = action.payload;
    });

    builder.addCase(searchUsers.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

 
    builder.addCase(verifyEmailforSignup.fulfilled, (state, action) => {
      state.loading = false;
      state.token = action.payload;
      state.successMessage = "Email verified!";
    });

    builder.addCase(verifyEmailforSignup.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Email verification failed";
    });

    builder.addCase(forgotPassword.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    });
    builder.addCase(forgotPassword.fulfilled, (state, action) => {
      state.loading = false;
      state.successMessage = action.payload;
    });
    builder.addCase(forgotPassword.rejected, (state, action) => {
      state.loading = false;
      state.error = (action.payload as string) || "Failed to send reset link";
    });

    builder.addCase(resetPassword.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    });
    builder.addCase(resetPassword.fulfilled, (state, action) => {
      state.loading = false;
      state.successMessage = action.payload;
    });
    builder.addCase(resetPassword.rejected, (state, action) => {
      state.loading = false;
      state.error = (action.payload as string) || "Failed to reset password";
    });
  },
});

export const { logout, clearUserError, clearUserSuccess } = userSlice.actions;

export default userSlice.reducer;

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
} from "./UserAPI";
import type { UserState } from "../../types/signup";
import type { IUser } from "../../types/user";
import type { SignIn } from "../../types/signin";

const initialState: UserState = {
  user: null,
  token: null,
  loading: false,
  error: null,
  successMessage: null,
  searchResults: []
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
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
        state.token = action.payload.token || null;
        state.user = {
          username: action.payload.username,
        } as IUser;
        localStorage.setItem("Authorization", action.payload.token || "");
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
    builder.addCase(
      registerUser.fulfilled,
      (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.successMessage = action.payload;
      }
    );
    builder.addCase(registerUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    builder.addCase(adminKeyCheck.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    });
    builder.addCase(
      adminKeyCheck.fulfilled,
      (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.successMessage = "Admin key verified!";
        localStorage.setItem("tokenforgotpassword", action.payload);
      }
    );
    builder.addCase(adminKeyCheck.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Admin key verification failed.";
    });

    builder.addCase(getUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(
      getUser.fulfilled,
      (state, action: PayloadAction<IUser>) => {
        state.loading = false;
        state.user = action.payload;
      }
    );
    builder.addCase(getUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Failed to fetch user data.";
    });
    builder.addCase(updatePassword.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(updatePassword.fulfilled, (state) => {
      state.loading = false;
      state.successMessage = "Password updated successfully!";
    });
    builder.addCase(updatePassword.rejected, (state, action) => {
      state.loading = false;
      state.error = (action.payload as string) || "Failed to update password.";
    });
    
    builder.addCase(updateUsername.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(updateUsername.fulfilled, (state) => {
      state.loading = false;
      state.successMessage = "Username updated successfully!";
    });
    builder.addCase(updateUsername.rejected, (state, action) => {
      state.loading = false;
      state.error = (action.payload as string) || "Failed to update Username.";
      
    });

    builder.addCase(searchUsers.pending, (state) => {
  state.loading = true;
  state.error = null;
  state.searchResults = [];
});

builder.addCase(searchUsers.fulfilled, (state, action) => {
  state.loading = false;
  state.searchResults = action.payload;
});

builder.addCase(searchUsers.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload as string;
});

builder.addCase(verifyEmailforSignup.fulfilled,(state, action) => {
  state.loading = false;
  state.token = action.payload
 
})
builder.addCase(verifyEmailforSignup.rejected, (state, action) => {

  state.loading = false;
  state.error = action.error.message
})

  },
});

export const { logout, clearUserError, clearUserSuccess } = userSlice.actions;

export default userSlice.reducer;

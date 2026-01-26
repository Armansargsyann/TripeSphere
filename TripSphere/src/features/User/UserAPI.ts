import type { IUserr, SignIn } from "../../types/signin";
import type { ILoginResponse,  Verifyemail } from "../../types/signup";
import type { ApiResponse } from "../../types/ResponseType";
import { Axios } from "../../configApp/axios-config";
import { createAsyncThunk } from "@reduxjs/toolkit";
import type { RegisterData } from "../../types/signin";
import type { FormValues } from "../../types/foradmintypes";
import type {
  IdataForUpdatePassword,
  IUser,
  UpdateUsername,
} from "../../types/user";
import type { AxiosError } from "axios";

export const loginUser = createAsyncThunk<
  SignIn,
  IUserr,
  { rejectValue: string }
>("user/login", async (data, { rejectWithValue }) => {
  try {
    const res = await Axios.post<ILoginResponse>("/auth/login", data);

    localStorage.setItem("Authorization", res.data.payload);

    return {
      username: res.data.username,
      token: res.data.payload,
      message: res.data.message,
    };
  } catch (err) {
    const error = err as AxiosError<{ message?: string }>;

    return rejectWithValue(
      error.response?.data?.message || "Login failed. Please try again."
    );
  }
});

export const registerUser = createAsyncThunk<
  string,
  RegisterData,
  { rejectValue: string }
>("user/register", async (data, { rejectWithValue }) => {
  try {
    const response = await Axios.post<ApiResponse<null>>("/auth/signup", data);
    return response.data.message;
  } catch (error) {
    console.error("Registration error:", error);
    return rejectWithValue("Registration failed. Please try again.");
  }
});

export const adminKeyCheck = createAsyncThunk<string, FormValues>(
  "admin/checkKey",
  async (data: FormValues) => {
    console.log("Admin key data:", data);
    try {
      const response = await Axios.post<ApiResponse<string>>(
        "/admin/be-admin",
        data
      );
      return response.data.message;
    } catch (error) {
      console.error("Admin key check error:", error);
      throw new Error("Admin key verification failed. Please try again.");
    }
  }
);

export const forgotPassword = createAsyncThunk<
  string,
  { email: string },
  { rejectValue: string }
>("user/forgotPassword", async (data, { rejectWithValue }) => {
  try {
    const response = await Axios.post<ApiResponse<string>>(
      "/auth/forgot-password",
      data
    );
    return response.data.message;
  } catch (error) {
    const err = error as AxiosError<{ message?: string; error?: { message?: string } }>;
    return rejectWithValue(
      err.response?.data?.error?.message ||
        err.response?.data?.message ||
        "Failed to send password reset email. Please try again."
    );
  }
});

export const resetPassword = createAsyncThunk<
  string,
  { token: string; newPassword: string },
  { rejectValue: string }
>("user/resetPassword", async (data, { rejectWithValue }) => {
  try {
    const response = await Axios.post<ApiResponse<string>>(
      "/auth/reset-password",
      data
    );
    return response.data.message;
  } catch (error) {
    const err = error as AxiosError<{ message?: string; error?: { message?: string } }>;
    return rejectWithValue(
      err.response?.data?.error?.message ||
        err.response?.data?.message ||
        "Failed to reset password. Please try again."
    );
  }
});

export const getUser = createAsyncThunk<IUser, void>(
  "user/getUser",
  async () => {
    const res = await Axios.get<ApiResponse<IUser>>("/account");
    console.log("Get user response:", res.data);
    return {
      username: res.data.payload.username,
      _id: res.data.payload._id,
      email: res.data.payload.email,
      emailVerified: res.data.payload.emailVerified,
      role: res.data.payload.role,
      isBlocked: res.data.payload.isBlocked,
      createdAt: res.data.payload.createdAt,
      updatedAt: res.data.payload.updatedAt,
    };
  }
);

export const updatePassword = createAsyncThunk<void, IdataForUpdatePassword>(
  "user/updatePassword",
  async (data: IdataForUpdatePassword) => {
    const res = await Axios.post<ApiResponse<void>>(
      "/account/update-password",
      data
    );
    console.log(res.data);
  }
);

export const updateUsername = createAsyncThunk<void, UpdateUsername>(
  "user/updateUsername",
  async (data: UpdateUsername) => {
    const res = await Axios.post<ApiResponse<void>>(
      "/account/update-username",
      data
    );
    console.log(res.data);
  }
);

export const searchUsers = createAsyncThunk<
  IUser[],
  string,
  { rejectValue: string }
>("user/searchUsers", async (query, thunkAPI) => {
  try {
    const res = await Axios.get(`/account/user?search=${query}`);
    console.log(res.data);
    return res.data.payload;
  } catch (err) {
    console.error(err);

    const axiosErr = err as AxiosError<{ message: string }>;

    return thunkAPI.rejectWithValue(
      axiosErr.response?.data?.message || "Search failed"
    );
  }
});


export const verifyEmailforSignup = createAsyncThunk<string, Verifyemail>(
"user/verifyforsignup",
 async (data: Verifyemail) => {
const res = await Axios.post<ApiResponse<string>>("/auth/verify-signup", data)
localStorage.setItem("Authorization", res.data.payload);
console.log(res.data)
return res.data.payload
}
)

export const updateProfilePhoto = createAsyncThunk<void, FormData>(
  "user/updateProfilePhoto",
  async (data: FormData) => {
    const res = await Axios.patch<ApiResponse<void>>(
      "/account/avatar",
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    console.log(res.data);
  }
);


import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AxiosError } from "axios";
import { Axios } from "../../configApp/axios-config";
import type { ApiErrorResponse, ApiResponse } from "../../types/ResponseType";
import type { ITrip, CreateTripDTO } from "../../types/tripes";

export const createTrip = createAsyncThunk<
  ITrip,
  CreateTripDTO,
  { rejectValue: string }
>("trips/create", async (data, { rejectWithValue }) => {
  try {
    const res = await Axios.post<ApiResponse<ITrip>>("/trip", data);
    return res.data.payload;
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(error.response?.data?.message || "Trip creation failed");
  }
});

export const getMyTrips = createAsyncThunk<
  ITrip[],
  void,
  { rejectValue: string }
>("trips/getMyTrips", async (_, { rejectWithValue }) => {
  try {
    const res = await Axios.get<ApiResponse<ITrip[]>>("/trip");
    return res.data.payload;
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(error.response?.data?.message || "Failed to load trips");
  }
});

export const toggleTripPrivacy = createAsyncThunk<
  ITrip,
  string,
  { rejectValue: string }
>("trips/togglePrivacy", async (id, { rejectWithValue }) => {
  try {
    const res = await Axios.patch<ApiResponse<ITrip>>(`/trip/${id}`);
    return res.data.payload;
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(error.response?.data?.message || "Privacy toggle failed");
  }
});

export const uploadTripCover = createAsyncThunk<
  ITrip,
  { id: string; file: File },
  { rejectValue: string }
>("trips/uploadCover", async ({ id, file }, { rejectWithValue }) => {
  try {
    const formData = new FormData();
    formData.append("cover", file);

    const res = await Axios.post<ApiResponse<ITrip>>(`/trip/${id}/cover`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data.payload;
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(error.response?.data?.message || "Cover upload failed");
  }
});

export const deleteTrip = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("trips/delete", async (id, { rejectWithValue }) => {
  try {
    await Axios.delete(`/trip/${id}`);
    return id;
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(error.response?.data?.message || "Delete failed");
  }
});

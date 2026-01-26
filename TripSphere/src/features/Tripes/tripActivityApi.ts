import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AxiosError } from "axios";
import { Axios } from "../../configApp/axios-config";
import type { ApiErrorResponse, ApiResponse } from "../../types/ResponseType";
import type {
  TripActivity,
  CreateTripActivityDTO,
  UpdateTripActivityDTO,
  CreateNightActivityDTO,
} from "./tripActivityTypes";

type TripActivityQuery = {
  tripDayId: string;
  cityId?: string;
};

function normalizeActivity(
  activity: TripActivity,
  context: TripActivityQuery
): TripActivity {
  return {
    ...activity,
    tripDayId: activity.day || context.tripDayId,
    cityId: context.cityId,
    activityId: activity.activity?.id,
  };
}

export const getTripActivities = createAsyncThunk<
  TripActivity[],
  TripActivityQuery,
  { rejectValue: string }
>("tripActivity/getAll", async (query, { rejectWithValue }) => {
  try {
    const res = await Axios.get<ApiResponse<TripActivity[]>>(
      `/activity/${query.tripDayId}`
    );
    return res.data.payload.map((a) => normalizeActivity(a, query));
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(
      error.response?.data?.message || "Failed to load activities"
    );
  }
});

export const createTripActivity = createAsyncThunk<
  TripActivity,
  CreateTripActivityDTO,
  { rejectValue: string }
>("tripActivity/create", async (data, { rejectWithValue }) => {
  try {
    const res = await Axios.post<ApiResponse<TripActivity>>("/activity", data);
    return normalizeActivity(res.data.payload, {
      tripDayId: data.tripDayId,
      cityId: data.cityId,
    });
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(
      error.response?.data?.message || "Failed to create activity"
    );
  }
});

export const createNightActivity = createAsyncThunk<
  TripActivity,
  CreateNightActivityDTO,
  { rejectValue: string }
>("tripActivity/createNight", async (data, { rejectWithValue }) => {
  try {
    const res = await Axios.post<ApiResponse<TripActivity>>(
      "/activity/night",
      data
    );
    return normalizeActivity(res.data.payload, {
      tripDayId: data.tripDayId,
      cityId: data.cityId,
    });
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(
      error.response?.data?.message || "Failed to create night activity"
    );
  }
});

export const updateTripActivity = createAsyncThunk<
  TripActivity,
  { id: string; data: UpdateTripActivityDTO },
  { rejectValue: string }
>("tripActivity/update", async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await Axios.patch<ApiResponse<TripActivity>>(
      `/activity/${id}`,
      data
    );
    if (!res.data.payload) {
      return rejectWithValue("Failed to update activity");
    }
    return res.data.payload;
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(
      error.response?.data?.message || "Failed to update activity"
    );
  }
});

export const deleteTripActivity = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("tripActivity/delete", async (id, { rejectWithValue }) => {
  try {
    await Axios.delete(`/activity/${id}`);
    return id;
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(
      error.response?.data?.message || "Failed to delete activity"
    );
  }
});

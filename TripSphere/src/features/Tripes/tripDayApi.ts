import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AxiosError } from "axios";
import { Axios } from "../../configApp/axios-config";
import type { ApiErrorResponse, ApiResponse } from "../../types/ResponseType";
import type { CreateTripDayDTO, TripDay, UpdateTripDayDTO } from "./tripDayTypes";

function normalizeTripDay(day: TripDay, cityId?: string): TripDay {
  return {
    ...day,
    cityId: cityId || day.cityId,
  };
}

export const getTripDaysByTripId = createAsyncThunk<
  TripDay[],
  string,
  { rejectValue: string }
>("tripDay/getAllByTrip", async (tripId, { rejectWithValue }) => {
  if (!tripId || !tripId.trim()) {
    return [];
  }
  try {
    const res = await Axios.get<ApiResponse<TripDay[]>>(`/trip-day/all/${tripId}`);
    return res.data.payload.map((d) => normalizeTripDay(d));
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    const message = error.response?.data?.message || "Failed to load trip days";
    if (
      error.response?.status === 404 ||
      (error.response?.status === 400 && /trip days not found/i.test(message))
    ) {
      return [];
    }
    return rejectWithValue(message);
  }
});

export const createTripDay = createAsyncThunk<
  TripDay,
  CreateTripDayDTO,
  { rejectValue: string }
>("tripDay/create", async (data, { rejectWithValue }) => {
  try {
    const payload = {
      ...data,
      order: data.order === 0 ? "0" : data.order,
    };
    const res = await Axios.post<ApiResponse<TripDay>>("/trip-day", payload);
    return normalizeTripDay(res.data.payload, data.cityId);
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(error.response?.data?.message || "Failed to create trip day");
  }
});

export const updateTripDay = createAsyncThunk<
  TripDay,
  UpdateTripDayDTO,
  { rejectValue: string }
>("tripDay/update", async (data, { rejectWithValue }) => {
  try {
    const res = await Axios.patch<ApiResponse<TripDay>>(`/trip-day/${data.id}`, {
      cityId: data.cityId,
      hotelId: data.hotelId,
    });
    return normalizeTripDay(res.data.payload, data.cityId);
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(error.response?.data?.message || "Failed to update trip day");
  }
});

export const deleteTripDay = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("tripDay/delete", async (id, { rejectWithValue }) => {
  try {
    await Axios.delete(`/trip-day/${id}`);
    return id;
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(error.response?.data?.message || "Failed to delete trip day");
  }
});

import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AxiosError } from "axios";
import { Axios } from "../../configApp/axios-config";
import type { ICity } from "../../types/city";
import type { ApiErrorResponse, ApiResponse } from "../../types/ResponseType";

function normalizeCity(city: ICity): ICity {
  return {
    ...city,
    id: city._id,
  };
}

export const getTopCities = createAsyncThunk<
  ICity[],
  void,
  { rejectValue: string }
>("city/getTop", async (_, { rejectWithValue }) => {
  try {
    const res = await Axios.get<ApiResponse<ICity[]>>("/city/top");
    return res.data.payload.map(normalizeCity);
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(
      error.response?.data?.message || "Failed to fetch top cities"
    );
  }
});

export const searchCity = createAsyncThunk<
  ICity[],
  string,
  { rejectValue: string }
>("city/search", async (name, { rejectWithValue }) => {
  try {
    const res = await Axios.get<ApiResponse<ICity[]>>("/city/search", {
      params: { name },
    });
    return res.data.payload.map(normalizeCity);
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(error.response?.data?.message || "City search failed");
  }
});

export const createCity = createAsyncThunk<
  ICity,
  FormData,
  { rejectValue: string }
>("city/create", async (formData, { rejectWithValue }) => {
  try {
    const res = await Axios.post<ApiResponse<ICity>>("/city", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return normalizeCity(res.data.payload);
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse & { error?: string }>;
    return rejectWithValue(
      error.response?.data?.error ||
        error.response?.data?.message ||
        "Failed to create city"
    );
  }
});

export const getCityById = createAsyncThunk<
  ICity,
  string,
  { rejectValue: string }
>("city/getById", async (id, { rejectWithValue }) => {
  try {
    const res = await Axios.get<ApiResponse<ICity>>(`/city/${id}`);
    return normalizeCity(res.data.payload);
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(error.response?.data?.message || "Failed to fetch city");
  }
});

export const updateCity = createAsyncThunk<
  ICity,
  { id: string; formData: FormData },
  { rejectValue: string }
>("city/update", async ({ id, formData }, { rejectWithValue }) => {
  try {
    const res = await Axios.patch<ApiResponse<ICity>>(`/city/${id}`, formData);
    return normalizeCity(res.data.payload);
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(error.response?.data?.message || "City update failed");
  }
});

export const deleteCity = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("city/delete", async (id, { rejectWithValue }) => {
  try {
    await Axios.delete(`/city/${id}`);
    return id;
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(error.response?.data?.message || "Delete city failed");
  }
});

export const deleteCityPhoto = createAsyncThunk<
  { id: string; filename: string },
  { id: string; filename: string },
  { rejectValue: string }
>("city/deletePhoto", async ({ id, filename }, { rejectWithValue }) => {
  try {
    await Axios.delete(`/city/${id}/photos`, {
      params: { filename },
    });
    return { id, filename };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(error.response?.data?.message || "Photo deletion failed");
  }
});

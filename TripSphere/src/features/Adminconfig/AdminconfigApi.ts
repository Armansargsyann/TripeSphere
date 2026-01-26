import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AxiosError } from "axios";
import { Axios } from "../../configApp/axios-config";
import type { ICity } from "../../types/city";
import type {
  ICountry,
  IdataforpostCity,
  IdataforpostCountry,
} from "../../types/countries&citys";
import type { Stats } from "../../types/foradmintypes";
import type { ApiErrorResponse, ApiResponse } from "../../types/ResponseType";

function normalizeCity(city: ICity): ICity {
  return {
    ...city,
    id: city._id,
  };
}

function normalizeCountry(country: ICountry): ICountry {
  return {
    ...country,
    cities: (country.cities || []).map(normalizeCity),
  };
}

export const postCountry = createAsyncThunk<ICountry, IdataforpostCountry>(
  "admin/post",
  async (data: IdataforpostCountry) => {
    const formdata = new FormData();

    formdata.append("name", data.name);
    formdata.append("description", data.description);

    if (data.country && data.country.length > 0) {
      for (const file of data.country) {
        formdata.append("country", file);
      }
    }

    const res = await Axios.post<ApiResponse<ICountry>>("/country", formdata);

    return normalizeCountry(res.data.payload);
  }
);

export const postCity = createAsyncThunk<ICountry, IdataforpostCity>(
  "admin/postcity",
  async (data: IdataforpostCity) => {
    const formdata = new FormData();

    formdata.append("name", data.name);
    formdata.append("description", data.description);
    formdata.append("countryName", data.countryName);
    if (data.city && data.city.length > 0) {
      for (const file of data.city) {
        formdata.append("city", file);
      }
    }
    const res = await Axios.post<ApiResponse<ICountry>>("/city", formdata);
    return normalizeCountry(res.data.payload);
  }
);

export const gettopCountres = createAsyncThunk<
  ICountry[],
  void,
  { rejectValue: string }
>("get/countres", async (_, { rejectWithValue }) => {
  try {
    const res = await Axios.get<ApiResponse<ICountry[]>>("/country");
    return res.data.payload.map(normalizeCountry);
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(error.response?.data?.message || "Failed to load countries");
  }
});

export const deleteCountry = createAsyncThunk<string, string>(
  "delete/countre",
  async (id) => {
    await Axios.delete<ApiResponse<void>>(`/country/${id}`);
    return id;
  }
);

export const updateCountry = createAsyncThunk<
  ICountry,
  { id: string; formData: FormData },
  { rejectValue: string }
>("admin/updateCountry", async ({ id, formData }, { rejectWithValue }) => {
  try {
    const res = await Axios.patch<ApiResponse<ICountry>>(`/country/${id}`, formData);
    return normalizeCountry(res.data.payload);
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(
      error.response?.data?.message || "Failed to update country"
    );
  }
});

export const deleteCountryPhoto = createAsyncThunk<
  { id: string; filename: string },
  { id: string; filename: string },
  { rejectValue: string }
>("admin/deleteCountryPhoto", async ({ id, filename }, { rejectWithValue }) => {
  try {
    await Axios.delete(`/country/${id}/photos`, { params: { filename } });
    return { id, filename };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(
      error.response?.data?.message || "Failed to delete photo"
    );
  }
});

export const deletePost = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("admin/deletePost", async (postId, { rejectWithValue }) => {
  try {
    await Axios.delete(`/posts/${postId}`);
    return postId;
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    return rejectWithValue(error.response?.data?.message || "Failed to delete post");
  }
});

export const statisticsForAdmin = createAsyncThunk<Stats>(
  "admin/statistics",
  async () => {
    const res = await Axios.get<ApiResponse<Stats>>("/admin/stats");
    return res.data.payload;
  }
);

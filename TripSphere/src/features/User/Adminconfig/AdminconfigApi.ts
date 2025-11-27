import type {
  ICountry,
  IdataforpostCity,
  IdataforpostCountry,
} from "../../../types/countries&citys";
import type { ApiResponse } from "../../../types/ResponseType";
import { Axios } from "../../../configApp/axios-config";
import { createAsyncThunk } from "@reduxjs/toolkit";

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

    return res.data.payload;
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
    return res.data.payload;
  }
);

export const gettopCountres = createAsyncThunk<ICountry[]>(
  "get/countres",
  async () => {
    const res = await Axios.get<ApiResponse<ICountry[]>>("/country")
    return res.data.payload
  }
);

export const deleteCountry = createAsyncThunk<string, string>(
  "delete/countre",
  async (id) => {
     await Axios.delete<ApiResponse<void>>(`/country/${id}`)
    return id;
      
  }
)
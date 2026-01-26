import { createSlice } from "@reduxjs/toolkit";
import type { CityState } from "../../types/city";
import {
  getTopCities,
  searchCity,
  createCity,
  getCityById,
  updateCity,
  deleteCity,
  deleteCityPhoto,
} from "./CitiesAPI";

const initialState: CityState = {
  cities: [],
  selectedCity: null,

  loadingFetch: false,
  loadingCreate: false,
  loadingUpdate: false,
  loadingDelete: false,
  loadingDeletePhoto: false,

  errorFetch: null,
  errorCreate: null,
  errorUpdate: null,
  errorDelete: null,
  errorDeletePhoto: null,

  successCreate: null,
  successUpdate: null,
  successDelete: null,
};

export const citySlice = createSlice({
  name: "city",
  initialState,
  reducers: {
    clearCityErrors: (state) => {
      state.errorFetch = null;
      state.errorCreate = null;
      state.errorUpdate = null;
      state.errorDelete = null;
      state.errorDeletePhoto = null;
    },
    clearCitySuccess: (state) => {
      state.successCreate = null;
      state.successUpdate = null;
      state.successDelete = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getTopCities.pending, (state) => {
      state.loadingFetch = true;
      state.errorFetch = null;
    });
    builder.addCase(getTopCities.fulfilled, (state, action) => {
      state.loadingFetch = false;
      state.cities = action.payload;
    });
    builder.addCase(getTopCities.rejected, (state, action) => {
      state.loadingFetch = false;
      state.errorFetch =
        (action.payload as string) ||
        action.error.message ||
        "Failed to fetch top cities";
    });

    builder.addCase(searchCity.fulfilled, (state, action) => {
      state.cities = action.payload;
    });
    builder.addCase(searchCity.rejected, (state, action) => {
      state.errorFetch =
        (action.payload as string) || action.error.message || "City search failed";
    });

    builder.addCase(createCity.pending, (state) => {
      state.loadingCreate = true;
      state.errorCreate = null;
    });
    builder.addCase(createCity.fulfilled, (state, action) => {
      state.loadingCreate = false;
      state.successCreate = "City created!";
      state.cities.push(action.payload);
    });
    builder.addCase(createCity.rejected, (state, action) => {
      state.loadingCreate = false;
      state.errorCreate = (action.payload as string) || "Create city failed";
    });

    builder.addCase(getCityById.fulfilled, (state, action) => {
      state.selectedCity = action.payload;
    });
    builder.addCase(getCityById.rejected, (state, action) => {
      state.errorFetch =
        (action.payload as string) || action.error.message || "Failed to fetch city";
    });

    builder.addCase(updateCity.pending, (state) => {
      state.loadingUpdate = true;
      state.errorUpdate = null;
    });
    builder.addCase(updateCity.fulfilled, (state, action) => {
      state.loadingUpdate = false;
      state.successUpdate = "City updated successfully!";
      state.selectedCity = action.payload;
    });
    builder.addCase(updateCity.rejected, (state, action) => {
      state.loadingUpdate = false;
      state.errorUpdate =
        (action.payload as string) || action.error.message || "City update failed";
    });

    builder.addCase(deleteCity.pending, (state) => {
      state.loadingDelete = true;
      state.errorDelete = null;
    });
    builder.addCase(deleteCity.fulfilled, (state, action) => {
      state.loadingDelete = false;
      state.successDelete = "City deleted!";
      state.cities = state.cities.filter((c) => c._id !== action.payload);
    });
    builder.addCase(deleteCity.rejected, (state, action) => {
      state.loadingDelete = false;
      state.errorDelete =
        (action.payload as string) || action.error.message || "Delete failed";
    });

    builder.addCase(deleteCityPhoto.pending, (state) => {
      state.loadingDeletePhoto = true;
      state.errorDeletePhoto = null;
    });
    builder.addCase(deleteCityPhoto.fulfilled, (state, action) => {
      state.loadingDeletePhoto = false;
      if (state.selectedCity) {
        state.selectedCity.images = state.selectedCity.images.filter(
          (img) => img !== action.payload.filename
        );
      }
    });
    builder.addCase(deleteCityPhoto.rejected, (state, action) => {
      state.loadingDeletePhoto = false;
      state.errorDeletePhoto =
        (action.payload as string) ||
        action.error.message ||
        "Photo deletion failed";
    });
  },
});

export const { clearCityErrors, clearCitySuccess } = citySlice.actions;
export default citySlice.reducer;

import { createSlice } from "@reduxjs/toolkit";
import type { HotelMeta } from "../../types/hotelMeta";
import { fetchHotelMeta } from "./hotelMetaApi";

type HotelMetaState = {
  items: HotelMeta[];
  loading: boolean;
  error: string | null;
  cityId: string;
  lastFetchedAt: string | null;
  activeRequestId: string | null;
  cache: Record<string, HotelMeta[]>;
  cacheFetchedAt: Record<string, string>;
};

const initialState: HotelMetaState = {
  items: [],
  loading: false,
  error: null,
  cityId: "",
  lastFetchedAt: null,
  activeRequestId: null,
  cache: {},
  cacheFetchedAt: {},
};

const hotelMetaSlice = createSlice({
  name: "hotelMeta",
  initialState,
  reducers: {
    clearHotelMeta(state) {
      state.items = [];
      state.error = null;
      state.cityId = "";
      state.lastFetchedAt = null;
      state.activeRequestId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHotelMeta.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.cityId = action.meta.arg.cityId;
        state.activeRequestId = action.meta.requestId;
      })
      .addCase(fetchHotelMeta.fulfilled, (state, action) => {
        if (state.activeRequestId !== action.meta.requestId) return;
        state.loading = false;
        state.items = action.payload;
        const key = action.meta.arg.cityId;
        state.cache[key] = action.payload;
        state.cacheFetchedAt[key] = new Date().toISOString();
        state.lastFetchedAt = new Date().toISOString();
      })
      .addCase(fetchHotelMeta.rejected, (state, action) => {
        if (state.activeRequestId !== action.meta.requestId) return;
        state.loading = false;
        state.error =
          (action.payload as string) || action.error.message || "Failed to load hotels";
        state.lastFetchedAt = new Date().toISOString();
      });
  },
});

export const { clearHotelMeta } = hotelMetaSlice.actions;
export default hotelMetaSlice.reducer;

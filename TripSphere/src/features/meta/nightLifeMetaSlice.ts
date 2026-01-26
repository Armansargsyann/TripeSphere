import { createSlice } from "@reduxjs/toolkit";
import type { NightLifeMeta } from "../../types/nightLifeMeta";
import { fetchNightLifeMeta } from "./nightLifeMetaApi";

type NightLifeMetaState = {
  items: NightLifeMeta[];
  loading: boolean;
  error: string | null;
  cityId: string;
  lastFetchedAt: string | null;
  activeRequestId: string | null;
  cache: Record<string, NightLifeMeta[]>;
  cacheFetchedAt: Record<string, string>;
};

const initialState: NightLifeMetaState = {
  items: [],
  loading: false,
  error: null,
  cityId: "",
  lastFetchedAt: null,
  activeRequestId: null,
  cache: {},
  cacheFetchedAt: {},
};

const nightLifeMetaSlice = createSlice({
  name: "nightLifeMeta",
  initialState,
  reducers: {
    clearNightLifeMeta(state) {
      state.items = [];
      state.error = null;
      state.cityId = "";
      state.lastFetchedAt = null;
      state.activeRequestId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNightLifeMeta.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.cityId = action.meta.arg.cityId;
        state.activeRequestId = action.meta.requestId;
      })
      .addCase(fetchNightLifeMeta.fulfilled, (state, action) => {
        if (state.activeRequestId !== action.meta.requestId) return;
        state.loading = false;
        state.items = action.payload;
        const key = action.meta.arg.cityId;
        if (key) {
          state.cache[key] = action.payload;
          state.cacheFetchedAt[key] = new Date().toISOString();
        }
        state.lastFetchedAt = new Date().toISOString();
      })
      .addCase(fetchNightLifeMeta.rejected, (state, action) => {
        if (state.activeRequestId !== action.meta.requestId) return;
        state.loading = false;
        state.error =
          (action.payload as string) || action.error.message || "Failed to load night life";
        state.lastFetchedAt = new Date().toISOString();
      });
  },
});

export const { clearNightLifeMeta } = nightLifeMetaSlice.actions;
export default nightLifeMetaSlice.reducer;

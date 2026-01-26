import { createSlice } from "@reduxjs/toolkit";
import type { ActivityMeta } from "../../types/activityMeta";
import { fetchActivitiesMeta } from "./activityMetaApi";

type ActivityMetaState = {
  items: ActivityMeta[];
  loading: boolean;
  error: string | null;
  cityId: string;
  lastFetchedAt: string | null;
  activeRequestId: string | null;
  cache: Record<string, ActivityMeta[]>;
  cacheFetchedAt: Record<string, string>;
};

const initialState: ActivityMetaState = {
  items: [],
  loading: false,
  error: null,
  cityId: "",
  lastFetchedAt: null,
  activeRequestId: null,
  cache: {},
  cacheFetchedAt: {},
};

const activityMetaSlice = createSlice({
  name: "activityMeta",
  initialState,
  reducers: {
    clearActivityMeta(state) {
      state.items = [];
      state.error = null;
      state.cityId = "";
      state.lastFetchedAt = null;
      state.activeRequestId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchActivitiesMeta.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.cityId = action.meta.arg.cityId;
        state.activeRequestId = action.meta.requestId;
      })
      .addCase(fetchActivitiesMeta.fulfilled, (state, action) => {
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
      .addCase(fetchActivitiesMeta.rejected, (state, action) => {
        if (state.activeRequestId !== action.meta.requestId) return;
        state.loading = false;
        state.error =
          (action.payload as string) || action.error.message || "Failed to load activities";
        state.lastFetchedAt = new Date().toISOString();
      });
  },
});

export const { clearActivityMeta } = activityMetaSlice.actions;
export default activityMetaSlice.reducer;

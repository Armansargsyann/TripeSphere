import { createSlice } from "@reduxjs/toolkit";
import type { TripDay } from "./tripDayTypes";
import {
  createTripDay,
  deleteTripDay,
  getTripDaysByTripId,
  updateTripDay,
} from "./tripDayApi";

type TripDayState = {
  days: TripDay[];
  loading: boolean;
  error: string | null;
  currentTripId: string | null;
};

const initialState: TripDayState = {
  days: [],
  loading: false,
  error: null,
  currentTripId: null,
};

const tripDaySlice = createSlice({
  name: "tripDay",
  initialState,
  reducers: {
    clearTripDayState(state) {
      state.days = [];
      state.loading = false;
      state.error = null;
      state.currentTripId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTripDaysByTripId.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.currentTripId = action.meta.arg;
      })
      .addCase(getTripDaysByTripId.fulfilled, (state, action) => {
        state.loading = false;
        state.days = action.payload;
      })
      .addCase(getTripDaysByTripId.rejected, (state, action) => {
        state.loading = false;
        state.error =
          (action.payload as string) || action.error.message || "Failed to load trip days";
      })

      .addCase(createTripDay.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTripDay.fulfilled, (state, action) => {
        state.loading = false;
        state.days.push(action.payload);
      })
      .addCase(createTripDay.rejected, (state, action) => {
        state.loading = false;
        state.error =
          (action.payload as string) || action.error.message || "Failed to create trip day";
      })

      .addCase(updateTripDay.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTripDay.fulfilled, (state, action) => {
        state.loading = false;
        const i = state.days.findIndex((d) => d._id === action.payload._id);
        if (i !== -1) {
          state.days[i] = {
            ...state.days[i],
            ...action.payload,
            cityId: action.payload.cityId || state.days[i].cityId,
          };
        } else {
          state.days.push(action.payload);
        }
      })
      .addCase(updateTripDay.rejected, (state, action) => {
        state.loading = false;
        state.error =
          (action.payload as string) || action.error.message || "Failed to update trip day";
      })

      .addCase(deleteTripDay.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTripDay.fulfilled, (state, action) => {
        state.loading = false;
        state.days = state.days.filter((d) => d._id !== action.payload);
      })
      .addCase(deleteTripDay.rejected, (state, action) => {
        state.loading = false;
        state.error =
          (action.payload as string) || action.error.message || "Failed to delete trip day";
      });
  },
});

export const { clearTripDayState } = tripDaySlice.actions;
export default tripDaySlice.reducer;

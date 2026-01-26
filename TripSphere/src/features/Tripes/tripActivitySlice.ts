import { createSlice } from "@reduxjs/toolkit";
import type { TripActivity } from "./tripActivityTypes";
import {
  getTripActivities,
  createTripActivity,
  createNightActivity,
  updateTripActivity,
  deleteTripActivity,
} from "./tripActivityApi";

type TripActivityState = {
  activities: TripActivity[];
  loading: boolean;
  error: string | null;
};

const initialState: TripActivityState = {
  activities: [],
  loading: false,
  error: null,
};

const tripActivitySlice = createSlice({
  name: "tripActivity",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTripActivities.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(getTripActivities.fulfilled, (s, a) => {
        s.loading = false;
        s.activities = a.payload;
      })
      .addCase(getTripActivities.rejected, (s, a) => {
        s.loading = false;
        s.error =
          (a.payload as string) || a.error.message || "Failed to load activities";
      })

      .addCase(createTripActivity.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(createTripActivity.fulfilled, (s, a) => {
        s.loading = false;
        s.activities.push(a.payload);
      })
      .addCase(createTripActivity.rejected, (s, a) => {
        s.loading = false;
        s.error =
          (a.payload as string) || a.error.message || "Failed to create activity";
      })

      .addCase(createNightActivity.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(createNightActivity.fulfilled, (s, a) => {
        s.loading = false;
        s.activities.push(a.payload);
      })
      .addCase(createNightActivity.rejected, (s, a) => {
        s.loading = false;
        s.error =
          (a.payload as string) || a.error.message || "Failed to create night activity";
      })

      .addCase(updateTripActivity.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(updateTripActivity.fulfilled, (s, a) => {
        const i = s.activities.findIndex((x) => x._id === a.payload._id);
        s.loading = false;
        if (i !== -1) {
          const existing = s.activities[i];
          s.activities[i] = {
            ...existing,
            ...a.payload,
            tripDayId: a.payload.tripDayId || existing.tripDayId || a.payload.day,
            cityId: a.payload.cityId || existing.cityId,
            activityId:
              a.payload.activityId || existing.activityId || a.payload.activity?.id,
          };
        } else {
          s.activities.push({
            ...a.payload,
            tripDayId: a.payload.tripDayId || a.payload.day,
            activityId: a.payload.activityId || a.payload.activity?.id,
          });
        }
      })
      .addCase(updateTripActivity.rejected, (s, a) => {
        s.loading = false;
        s.error =
          (a.payload as string) || a.error.message || "Failed to update activity";
      })

      .addCase(deleteTripActivity.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(deleteTripActivity.fulfilled, (s, a) => {
        s.loading = false;
        s.activities = s.activities.filter((x) => x._id !== a.payload);
      })
      .addCase(deleteTripActivity.rejected, (s, a) => {
        s.loading = false;
        s.error =
          (a.payload as string) || a.error.message || "Failed to delete activity";
      });
  },
});

export default tripActivitySlice.reducer;

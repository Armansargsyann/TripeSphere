import { createSlice } from "@reduxjs/toolkit";
import {
  createTrip,
  getMyTrips,
  toggleTripPrivacy,
  uploadTripCover,
  deleteTrip,
} from "./TripeApi";
import type { ITrip } from "../../types/tripes";

interface TripsState {
  trips: ITrip[];
  loading: boolean;
  error: string | null;
}

const initialState: TripsState = {
  trips: [],
  loading: false,
  error: null,
};

const tripsSlice = createSlice({
  name: "trips",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      
      .addCase(createTrip.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTrip.fulfilled, (state, action) => {
        state.loading = false;
        state.trips.push(action.payload);
      })
      .addCase(createTrip.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      
      .addCase(getMyTrips.pending, (state) => {
        state.loading = true;
      })
      .addCase(getMyTrips.fulfilled, (state, action) => {
        state.loading = false;
        state.trips = action.payload;
      })
      .addCase(getMyTrips.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      
      .addCase(toggleTripPrivacy.fulfilled, (state, action) => {
        const idx = state.trips.findIndex(
          (t) => t._id === action.payload._id
        );
        if (idx !== -1) state.trips[idx] = action.payload;
      })

            .addCase(uploadTripCover.fulfilled, (state, action) => {
        const idx = state.trips.findIndex(
          (t) => t._id === action.payload._id
        );
        if (idx !== -1) state.trips[idx] = action.payload;
      })

      
      .addCase(deleteTrip.fulfilled, (state, action) => {
        state.trips = state.trips.filter(
          (t) => t._id !== action.payload
        );
      });
  },
});

export default tripsSlice.reducer;

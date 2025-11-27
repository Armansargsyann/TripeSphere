import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ICountry, IAdminConfigState } from "../../../types/countries&citys";
import { deleteCountry, gettopCountres, postCity, postCountry } from "./AdminconfigApi";



const initialState: IAdminConfigState = {
  countries: [],
  currentCountry: null,
  loading: false,
  error: null,
  successMessage: null, 
};

const adminConfigSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    clearAdminError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    
    builder.addCase(postCountry.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(postCountry.fulfilled, (state, action: PayloadAction<ICountry>) => {
  
      state.currentCountry = action.payload;
      state.loading = false;
      state.successMessage = "Country posted successfully!";
    });
    builder.addCase(postCountry.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
    builder.addCase(postCity.fulfilled, (state, action: PayloadAction<ICountry>) => {
     
      state.currentCountry = action.payload;
      state.loading = false;
      state.successMessage = "City posted successfully!";
    });
    builder.addCase(postCity.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    builder.addCase(gettopCountres.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(gettopCountres.fulfilled, (state, action: PayloadAction<ICountry[]>) => {
     
      state.countries = action.payload;
      state.loading = false;
    });
    builder.addCase(gettopCountres.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
      state.countries = []; 
    });
    builder.addCase(deleteCountry.fulfilled, (state, action: PayloadAction<string>) => {
       state.loading = false;
       state.countries = state.countries.filter(
      (country) => country._id !== action.payload
    );
    })
  },
});
export const { clearAdminError } = adminConfigSlice.actions;
export default adminConfigSlice.reducer;
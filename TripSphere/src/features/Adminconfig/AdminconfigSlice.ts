import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ICountry, IAdminConfigState } from "../../types/countries&citys";
import { deleteCountry, deleteCountryPhoto, deletePost, gettopCountres, postCountry, statisticsForAdmin, updateCountry } from "./AdminconfigApi";



const initialState: IAdminConfigState = {
  countries: [],
  currentCountry: null,
  loading: false,
  error: null,
  successMessage: null, 
  posts: [],
  statitistics: {},
};

const adminConfigSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    clearAdminError: (state) => {
      state.error = null;
    },
    giveCountryId:(state, action:PayloadAction<string>)=>{
      const country =state.countries.find(c=>c.name.toLowerCase() === action.payload.toLowerCase());
      if(country){
        console.log("Matched Country:", country);
        state.currentCountry = country;
      }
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
      state.error =
        (action.payload as string) || action.error.message || "Failed to load countries";
      state.countries = []; 
    });
    builder.addCase(deleteCountry.fulfilled, (state, action: PayloadAction<string>) => {
       state.loading = false;
       state.countries = state.countries.filter(
      (country) => country._id !== action.payload
    );
    });
    builder.addCase(updateCountry.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(updateCountry.fulfilled, (state, action: PayloadAction<ICountry>) => {
      state.loading = false;
      state.currentCountry = action.payload;
      state.countries = state.countries.map((country) =>
        country._id === action.payload._id ? action.payload : country
      );
      state.successMessage = "Country updated successfully!";
    });
    builder.addCase(updateCountry.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
    builder.addCase(deleteCountryPhoto.fulfilled, (state, action) => {
      const { id, filename } = action.payload;
      state.countries = state.countries.map((country) =>
        country._id === id
          ? { ...country, images: country.images.filter((img) => img !== filename) }
          : country
      );
    });
    builder.addCase(deletePost.pending, (state) => {
  state.loading = true;
  state.error = null;
});
builder.addCase(deletePost.fulfilled, (state, action) => {
  state.loading = false;
  state.posts = state.posts.filter((p: any) => (p._id || p.id) !== action.payload);
});
builder.addCase(deletePost.rejected, (state, action) => {
  state.loading = false;
  state.error = action.error.message || "Failed to delete post";
});
builder.addCase(statisticsForAdmin.pending, (state) => {
  state.loading = true;
  state.error = null;
});
builder.addCase(statisticsForAdmin.fulfilled, (state, action) => {
  state.loading = false;
  state.statitistics = action.payload;
  // You can store statistics in the state if needed
});
builder.addCase(statisticsForAdmin.rejected, (state, action) => {
  state.loading = false;
  state.error = action.error.message || "Failed to fetch statistics";
});

  },
});
export const { clearAdminError, giveCountryId } = adminConfigSlice.actions;
export default adminConfigSlice.reducer;

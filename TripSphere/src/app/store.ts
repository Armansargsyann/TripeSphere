
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/User/UserSlice";
import adminReducer from "../features/User/Adminconfig/AdminconfigSlice"

export const store = configureStore({
  reducer: {
    user: userReducer,
    adminconfig: adminReducer
  },
});
export type RootState = ReturnType<typeof store.getState>; 
export type AppDispatch = typeof store.dispatch;

import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/User/UserSlice";
import adminReducer from "../features/Adminconfig/AdminconfigSlice"
import citySliceReducer from "../features/Cities/CitiesSlice";
import tripeReducer from "../features/Tripes/TripeSlice";
import tripActivityReducer from "../features/Tripes/tripActivitySlice";
import tripDayReducer from "../features/Tripes/tripDaySlice";
import hotelMetaReducer from "../features/meta/hotelMetaSlice";
import activityMetaReducer from "../features/meta/activityMetaSlice";
import nightLifeMetaReducer from "../features/meta/nightLifeMetaSlice";
import socialReducer from "../features/Social/socialSlice";
export const store = configureStore({
  reducer: {
    userS: userReducer,
    adminconfig: adminReducer,
    citySlice: citySliceReducer,
    tripes:  tripeReducer,
    tripActivity: tripActivityReducer,
    tripDay: tripDayReducer,
    hotelMeta: hotelMetaReducer,
    activityMeta: activityMetaReducer,
    nightLifeMeta: nightLifeMetaReducer,
    social: socialReducer,

  },
});
export type RootState = ReturnType<typeof store.getState>; 
export type AppDispatch = typeof store.dispatch;

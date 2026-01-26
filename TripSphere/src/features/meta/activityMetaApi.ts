import { createAsyncThunk } from "@reduxjs/toolkit";
import { Axios } from "../../configApp/axios-config";
import type { RootState } from "../../app/store";
import type { ApiResponse } from "../../types/ResponseType";
import type { ActivityMeta } from "../../types/activityMeta";
import { extractMetaPayload, getMetaErrorMessage } from "./metaApiUtils";

function normalizeActivityMeta(item: any): ActivityMeta {
  return {
    id: item.id || item._id,
    name: item.name,
    type: item.type ?? null,
    address: item.address ?? null,
    lat: item.lat ?? null,
    lon: item.lon ?? null,
    phone: item.phone ?? null,
    email: item.email ?? null,
    website: item.website ?? null,
    openingHours: item.openingHours ?? null,
    cuisine: item.cuisine ?? null,
    images: item.images ?? null,
  };
}

type FetchActivitiesArgs = {
  cityId: string;
};

export const fetchActivitiesMeta = createAsyncThunk<
  ActivityMeta[],
  FetchActivitiesArgs,
  { rejectValue: string; state: RootState }
>("activityMeta/fetch", async ({ cityId }, { rejectWithValue, getState, signal }) => {
  if (!cityId) {
    return [];
  }
  const cached = getState().activityMeta.cache[cityId];
  if (cached) {
    return cached;
  }
  try {
    const res = await Axios.get<ApiResponse<unknown>>("/metadata/activities", {
      params: { cityId },
      signal,
    });
    const payload = extractMetaPayload<ActivityMeta>(res.data);
    return payload.map(normalizeActivityMeta);
  } catch (err) {
    return rejectWithValue(getMetaErrorMessage(err, "Failed to load activity metadata"));
  }
});

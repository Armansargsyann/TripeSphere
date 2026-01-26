import { createAsyncThunk } from "@reduxjs/toolkit";
import { Axios } from "../../configApp/axios-config";
import type { RootState } from "../../app/store";
import type { ApiResponse } from "../../types/ResponseType";
import type { NightLifeMeta } from "../../types/nightLifeMeta";
import { extractMetaPayload, getMetaErrorMessage } from "./metaApiUtils";

function normalizeNightLifeMeta(item: any): NightLifeMeta {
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
  };
}

type FetchNightLifeArgs = {
  cityId: string;
};

export const fetchNightLifeMeta = createAsyncThunk<
  NightLifeMeta[],
  FetchNightLifeArgs,
  { rejectValue: string; state: RootState }
>("nightLifeMeta/fetch", async ({ cityId }, { rejectWithValue, getState, signal }) => {
  if (!cityId) {
    return [];
  }
  const cached = getState().nightLifeMeta.cache[cityId];
  if (cached) {
    return cached;
  }
  try {
    const res = await Axios.get<ApiResponse<unknown>>("/metadata/night-life", {
      params: { cityId },
      signal,
    });
    const payload = extractMetaPayload<NightLifeMeta>(res.data);
    return payload.map(normalizeNightLifeMeta);
  } catch (err) {
    return rejectWithValue(getMetaErrorMessage(err, "Failed to load night-life metadata"));
  }
});

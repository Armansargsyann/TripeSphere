import { createAsyncThunk } from "@reduxjs/toolkit";
import { Axios } from "../../configApp/axios-config";
import type { RootState } from "../../app/store";
import type { ApiResponse } from "../../types/ResponseType";
import type { HotelMeta } from "../../types/hotelMeta";
import { extractMetaPayload, getMetaErrorMessage } from "./metaApiUtils";

function normalizeHotelMeta(item: any): HotelMeta {
  return {
    id: item.id || item._id,
    name: item.name,
    type: item.type ?? null,
    address: item.address ?? null,
    lat: item.lat ?? null,
    lon: item.lon ?? null,
    stars: item.stars ?? null,
    rooms: item.rooms ?? null,
    phone: item.phone ?? null,
    website: item.website ?? null,
    email: item.email ?? null,
    image: item.image ?? null,
    images: item.images ?? null,
  };
}

type FetchHotelMetaArgs = {
  cityId: string;
};

const DEBUG_HOTEL_META =
  import.meta.env.DEV &&
  String(import.meta.env.VITE_DEBUG_HOTEL_META || "").toLowerCase() === "true";

function normalizeValue(value: unknown) {
  if (value === null || value === undefined) return "";
  const str = String(value).trim();
  if (!str || str === "undefined" || str === "null") return "";
  return str;
}

function isObjectId(value: string) {
  return /^[0-9a-f]{24}$/i.test(value);
}

export const fetchHotelMeta = createAsyncThunk<
  HotelMeta[],
  FetchHotelMetaArgs,
  { rejectValue: string; state: RootState }
>("hotelMeta/fetch", async ({ cityId }, { rejectWithValue, getState, signal }) => {
  const normalizedCityId = normalizeValue(cityId);
  if (!normalizedCityId || !isObjectId(normalizedCityId)) {
    if (DEBUG_HOTEL_META) {
      console.error(
        "Cannot fetch hotels: backend requires ObjectId via query param id. Invalid cityId provided.",
        { cityId }
      );
    }
    return [];
  }
  const cached = getState().hotelMeta.cache[normalizedCityId];
  if (cached) {
    return cached;
  }

  try {
    const res = await Axios.get<ApiResponse<unknown>>("/metadata/hotels", {
      params: { id: normalizedCityId },
      signal,
    });
    const payload = extractMetaPayload<HotelMeta>(res.data);
    return payload.map(normalizeHotelMeta);
  } catch (err) {
    return rejectWithValue(getMetaErrorMessage(err, "Failed to load hotel metadata"));
  }
});

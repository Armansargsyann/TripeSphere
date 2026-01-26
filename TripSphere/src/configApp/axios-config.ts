import axios from "axios";

const DEBUG_HOTEL_META =
  import.meta.env.DEV &&
  String(import.meta.env.VITE_DEBUG_HOTEL_META || "").toLowerCase() === "true";

export const Axios = axios.create({
  baseURL: `${import.meta.env.VITE_APP_DOMAIN}/`,
});

Axios.interceptors.request.use(
  (config) => {
    if (DEBUG_HOTEL_META && config.url?.includes("/metadata/hotels")) {
      const baseURL = config.baseURL ?? "";
      const url = config.url ?? "";
      console.debug("[hotelMeta] request", {
        url: `${baseURL}${url}`,
        params: config.params,
      });
    }
    const token = localStorage.getItem("Authorization");
    if (token) {
      const normalizedToken = token.startsWith("Bearer ")
        ? token
        : `Bearer ${token}`;
      config.headers.Authorization = normalizedToken;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

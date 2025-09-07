import axios from "axios";
import Cookies from "js-cookie";

const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export const api = axios.create({
  baseURL,
  withCredentials: true,           // penting
  xsrfCookieName: "XSRF-TOKEN",    // cookie dari Sanctum
  xsrfHeaderName: "X-XSRF-TOKEN",  // header yang dicek Laravel
});

api.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest";

// *** kunci: set header dari cookie setiap request ***
api.interceptors.request.use((config) => {
  const token = Cookies.get("XSRF-TOKEN");
  if (token) {
    (config.headers as any)["X-XSRF-TOKEN"] = decodeURIComponent(token);
  }
  return config;
});

export const getCsrf = () => api.get("/sanctum/csrf-cookie");

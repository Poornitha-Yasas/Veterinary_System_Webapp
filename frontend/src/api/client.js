import axios from "axios";
import { getAuthSession } from "../utils/auth";

export const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:8000";

export const STATS_CHANGED_EVENT = "vet:stats-changed";

export function notifyStatsChanged() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(STATS_CHANGED_EVENT));
  }
}

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const session = getAuthSession();
  if (session?.token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${session.token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    const method = (response.config?.method || "get").toLowerCase();
    if (["post", "put", "patch", "delete"].includes(method)) {
      notifyStatsChanged();
    }
    return response;
  },
  (error) => Promise.reject(error)
);

export default api;

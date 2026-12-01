import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" }
});

api.interceptors.request.use((config) => {
  let session = null;
  try { session = JSON.parse(localStorage.getItem("habitsync-session") || "null"); } catch { localStorage.removeItem("habitsync-session"); }
  if (session?.token) config.headers.Authorization = `Bearer ${session.token}`;
  return config;
});

api.interceptors.response.use((response) => response.data, (error) => {
  const message = error.response?.data?.message || error.message || "Request failed";
  return Promise.reject(new Error(message));
});

export default api;
export { api };

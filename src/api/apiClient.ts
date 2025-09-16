import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_SKETCHFAB_BASE_URL || "https://api.sketchfab.com/v3",
  timeout: 12000,
  headers: { "Content-Type": "application/json" },
});

// Token opcional
const token = import.meta.env.VITE_SKETCHFAB_TOKEN;
if (token) api.defaults.headers.common["Authorization"] = `Token ${token}`;

// Manejo de errores uniforme
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg =
      err?.response?.data?.message ||
      err?.response?.statusText ||
      err?.message ||
      "Error de red";
    return Promise.reject(new Error(msg));
  }
);

export default api;

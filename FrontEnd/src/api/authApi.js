import axios from "axios";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || "http://localhost:8050"}/api/auth`,
  headers: { "Content-Type": "application/json" },
});

export const authApi = {
  // Backend me field userName hai - N bada, isliye userName bhej rahe hai
  login: (userName, password) => api.post("/login", { userName, password }),
  register: (userName, password) => api.post("/register", { userName, password }),
};
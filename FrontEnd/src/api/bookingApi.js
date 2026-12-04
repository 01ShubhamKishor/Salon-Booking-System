import axios from "axios";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || "http://localhost:8050"}/api`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ======== AUTH ========
export const authApi = {
  login: (username, password) => api.post("/auth/login", { username, password }),
  register: (data) => api.post("/auth/register", data),
};

// ======== CATEGORY ========
export const categoryApi = {
  getAll: () => api.get("/categories"),
  getActive: () => api.get("/categories/active"),
  getById: (id) => api.get(`/categories/${id}`),
  create: (data) => api.post("/categories", data),
  // NOTE: Backend me PUT /categories/{id} hai hi nahi, sirf toggle hai
  // Isliye update ke liye hum delete + create nahi karenge, toggle hi use karenge
  // Agar update chahiye to backend me add karna padega - neeche bataya hai
  update: (id, data) => api.put(`/categories/${id}`, data),
  toggle: (id) => api.put(`/categories/${id}/toggle`),
  delete: (id) => api.delete(`/categories/${id}`),
};

// ======== BOOKING + SERVICE + GALLERY ========
export const bookingApi = {
  // ===== BOOKING - SINGULAR /booking hai, /bookings nahi =====
  create: (data) => api.post("/booking", data),
  getAll: () => api.get("/booking"),
  getById: (id) => api.get(`/booking/${id}`),
  update: (id, data) => api.put(`/booking/${id}`, data),
  updateStatus: (id, status) => api.put(`/booking/${id}/status?status=${status}`),
  delete: (id) => api.delete(`/booking/${id}`),
  getSlots: (params) => api.get("/booking/slots", { params }),

  // ===== HOME =====
  getGallery: () => api.get("/gallery/active"),
  // Backend me /services/active hai hi nahi, isliye /services se laake frontend me filter karenge
  getActiveServices: () => api.get("/services"),

  // ===== GALLERY - ADMIN =====
  getAllGallery: () => api.get("/gallery"),
  createGallery: (data) => api.post("/gallery", data),
  updateGallery: (id, data) => api.put(`/gallery/${id}`, data),
  toggleGallery: (id) => api.put(`/gallery/${id}/toggle`),
  deleteGallery: (id) => api.delete(`/gallery/${id}`),

  // ===== CATEGORY =====
  getCategories: () => api.get("/categories"),
  getActiveCategories: () => api.get("/categories/active"),
  createCategory: (data) => api.post("/categories", data),
  updateCategory: (id, data) => api.put(`/categories/${id}`, data),
  toggleCategory: (id) => api.put(`/categories/${id}/toggle`),
  deleteCategory: (id) => api.delete(`/categories/${id}`),

  // ===== SERVICE - ADMIN =====
  // Admin ke liye /services/admin/all hai
  getAllServicesAdmin: () => api.get("/services/admin/all"),
  getAllServices: () => api.get("/services"),
  createService: (data) => api.post("/services", data),
  updateService: (id, data) => api.put(`/services/${id}`, data),
  toggleService: (id) => api.put(`/services/${id}/toggle`),
  deleteService: (id) => api.delete(`/services/${id}`),

  // ===== IMAGE UPLOAD =====
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post("/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

export default api;
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // Adjust if backend is on a different port/URL
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Handle token expiration or unauthorized access
      localStorage.removeItem("token");
      // Optionally redirect to login, but better handled in Context/Components
    }
    return Promise.reject(error);
  }
);

export default api;

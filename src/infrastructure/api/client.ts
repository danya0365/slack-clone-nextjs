import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    // You can add auth token here if needed
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error status
      const message = error.response.data?.message || "เกิดข้อผิดพลาด";
      console.error("API Error:", message);
      return Promise.reject(new Error(message));
    } else if (error.request) {
      // Request was made but no response
      console.error("Network Error:", error.request);
      return Promise.reject(new Error("ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์"));
    } else {
      // Something else happened
      console.error("Error:", error.message);
      return Promise.reject(error);
    }
  }
);

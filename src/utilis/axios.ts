import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api", // Laravel backend
  withCredentials: true, // send cookies (for refresh_token)
});

let token: null | string = null;

export const setToken = (newToken: string) => {
  if (newToken) {
    token = newToken; // ✅ update outer variable
    console.log("setToken", token);
  }
};

// Add access token from localStorage before every request
api.interceptors.request.use(
  (config) => {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Automatically handle 401 (expired token)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    console.log(error);
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshResponse = await axios.post(
          "http://localhost:8000/api/refresh",
          {},
          { withCredentials: true }
        );
        const newToken = refreshResponse.data.access_token;
        // if (typeof window !== "undefined") {
        //   localStorage.setItem("access_token", newToken);
        // }
        api.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;

        // Retry the failed request
        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        console.error("Refresh token failed:", refreshError);
        console.log(refreshError);
        // window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

export default api;

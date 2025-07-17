import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4001";
const API_USER = process.env.NEXT_PUBLIC_API_USER;
const API_PASSWORD = process.env.NEXT_PUBLIC_API_PASSWORD;

const instance = axios.create({
  baseURL: API_URL,
});

instance.interceptors.request.use(
  function (config) {
    if (API_USER && API_PASSWORD) {
      const token = Buffer.from(`${API_USER}:${API_PASSWORD}`).toString(
        "base64"
      );
      config.headers.Authorization = `Basic ${token}`;
    } else {
      console.warn(
        "API credentials not found. Requests will be made without authentication."
      );
    }
    config.headers["ngrok-skip-browser-warning"] = "true";
    config.params = { ...config.params, lng: "es" };

    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    const status = error?.response?.status;
    const message = error?.response?.data?.message || "An error occurred";

    switch (status) {
      case 401:
        console.error("Authentication failed. Please check your credentials.");
        break;
      case 403:
        console.error(
          "Access forbidden. You don't have permission to access this resource."
        );
        break;
      case 404:
        console.error("Resource not found.");
        break;
      case 500:
        console.error("Server error. Please try again later.");
        break;
      default:
        console.error(`Request failed: ${message}`);
    }

    return Promise.reject(error);
  }
);

export default instance;

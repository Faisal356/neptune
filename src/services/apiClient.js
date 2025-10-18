import axios from "axios";

// Utility function to get the token from localStorage
const getToken = () => localStorage.getItem("token");

const createAxiosInstance = (baseUrl, headers = {}) => {
  return axios.create({
    baseURL: baseUrl,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`,
      ...headers,
    },
  });
};

// Define the URLs for different environments (Local, Prod, In-house)
const url = [
  import.meta.env.VITE_APP_LOCAL_BASE_URL,
  import.meta.env.VITE_APP_PROD_BASE_URL,
  import.meta.env.VITE_APP_INHOUSE_BASE_URL,
  import.meta.env.VITE_APP_LOCAL,
  import.meta.env.VITE_APP_AUDIO_PATH
];

// Default base URL (can be dynamically changed)
export let baseUrl = url[1]; // Example: use In-house URL by default

// Create axios instances for different types of requests
export const axiosInstance = createAxiosInstance(baseUrl);
export const axiosInstanceFile = createAxiosInstance(baseUrl, {
  'Content-Type': 'multipart/form-data',
});

export default axiosInstance;

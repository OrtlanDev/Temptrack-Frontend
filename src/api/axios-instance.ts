// axios-instance.ts
import axios from "axios";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("access");
        if (token && config.url != "/auth/token/refresh/") {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        const serverMessage = error.response?.data?.message;
        return Promise.reject(new Error(serverMessage ?? "Petition error"));
    }
);

export default axiosInstance;

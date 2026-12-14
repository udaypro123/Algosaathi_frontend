import axios from "axios";
import { reportApiFailure } from "../common/apiRequestTracker";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "/api",
    timeout: 10000,
});



api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,

    (error) => {
        console.error("API request failed", error.response?.status ?? "Network error");

        const requestPath = error.config?.url
            ?.split("?")[0]
            ?.replace(/\/$/, "");
        const isLoginRequest = requestPath?.endsWith("/auth/login");

        reportApiFailure(error);

        if (error.response?.status === 401 && !isLoginRequest) {
            localStorage.removeItem("token");
            window.location.href = "/login";
        }

        return Promise.reject(error);
    }
);

export default api;

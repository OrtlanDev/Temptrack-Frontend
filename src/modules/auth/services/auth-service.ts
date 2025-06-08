import axiosInstance from "@/api/axios-instance";
import type { User } from "../types/user.types";

interface AuthResponse {
    auth: {
        access: string;
        refresh: string;
        expires_in: number;
    };
    user: User;
}

interface RegisterResponse {
    user: User;
}
interface RefreshTokenResponse {
    access: string;
}
interface IsFirstStartResponse {
    isFirstStart: boolean;
}

interface BackendIsFirstStartResponse {
    is_first_start: boolean;
}

async function login(username: string, password: string): Promise<AuthResponse> {
    const res = await axiosInstance.post<AuthResponse>("/auth/login/", {
        username,
        password,
    });
    return res.data;
}

async function refreshToken(refresh: string): Promise<RefreshTokenResponse> {
    const res = await axiosInstance.post<RefreshTokenResponse>("/auth/token/refresh/", { refresh });
    return res.data;
}

async function registerDirector(username: string, password: string): Promise<AuthResponse> {
    const res = await axiosInstance.post<AuthResponse>("/auth/register/", {
        username,
        password,
    });
    return res.data;
}

async function registerMeteorologist(username: string, password: string): Promise<RegisterResponse> {
    const res = await axiosInstance.post<RegisterResponse>("/auth/register/", {
        username,
        password,
    });
    return res.data;
}

async function isFirstStart(): Promise<IsFirstStartResponse> {
    const res = await axiosInstance.get<BackendIsFirstStartResponse>("/auth/");
    return { isFirstStart: res.data.is_first_start };
}

export const authService = {
    login,
    refreshToken,
    registerDirector,
    registerMeteorologist,
    isFirstStart,
};

export default authService;

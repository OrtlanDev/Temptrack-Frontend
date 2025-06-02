import axiosInstance from "@/api/axios-instance";
import axios from "axios";
import type { ErrorResponse } from "../types/errorResponse.types";
import type { User } from "../types/user.types";

interface AuthResponse {
    auth: {
        access: string;
        refresh: string;
        expires_in: number;
    };
    user: User;
}
async function login(username: string, password: string): Promise<AuthResponse> {
    try {
        const response = await axiosInstance.post<AuthResponse>("/auth/login/", {
            username,
            password,
        });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError<ErrorResponse>(error)) {
            const serverMessage = error.response?.data?.message;
            throw new Error(serverMessage ?? "Authentication error");
        }
        throw new Error((error as Error).message ?? "Unknown authentication error");
    }
}

export const authService = {
    login,
};

export default authService;

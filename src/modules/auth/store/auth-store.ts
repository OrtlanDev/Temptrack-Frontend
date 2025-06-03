import { authService } from "@/modules/auth/services/auth-service";
import { create } from "zustand";
import type { User } from "../types/user.types";

type AuthState = {
    user: User | null;
    access: string | null;
    refresh: string | null;
    isLoading: boolean;
    error: string | null;
    login: (username: string, password: string) => Promise<void>;
    registerDirector: (username: string, password: string) => Promise<void>;
    logout: () => void;
};

const accessTokenInStorage = localStorage.getItem("access");
const refreshTokenInStorage = localStorage.getItem("refresh");
const userInStorage = localStorage.getItem("user");
const initialUser: User | null = userInStorage ? JSON.parse(userInStorage) : null;

export const useAuthStore = create<AuthState>((set) => ({
    user: initialUser,
    access: accessTokenInStorage,
    refresh: refreshTokenInStorage,
    isLoading: false,
    error: null,

    login: async (username, password) => {
        set({ isLoading: true, error: null });

        try {
            const { auth, user } = await authService.login(username, password);

            set({
                user,
                access: auth.access,
                refresh: auth.refresh,
                isLoading: false,
            });

            localStorage.setItem("access", auth.access);
            localStorage.setItem("refresh", auth.refresh);
            localStorage.setItem("user", JSON.stringify(user));
        } catch (err: any) {
            set({
                error: err.message,
                isLoading: false,
            });
        }
    },

    registerDirector: async (username, password) => {
        set({ isLoading: true, error: null });
        try {
            const { auth, user } = await authService.registerDirector(username, password);

            set({
                user,
                access: auth.access,
                refresh: auth.refresh,
                isLoading: false,
            });

            localStorage.setItem("access", auth.access);
            localStorage.setItem("refresh", auth.refresh);
            localStorage.setItem("user", JSON.stringify(user));
        } catch (err: any) {
            set({
                error: err.message,
                isLoading: false,
            });
        }
    },

    logout: () => {
        set({
            user: null,
            access: null,
            refresh: null,
            isLoading: false,
            error: null,
        });
        localStorage.removeItem("user");
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
    },
}));

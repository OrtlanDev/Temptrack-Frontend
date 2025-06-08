import { authService } from "@/modules/auth/services/auth-service";
import { create } from "zustand";
import type { User } from "../types/user.types";
import { getFromStorage, removeKeys, saveToStorage } from "../utils/utils";

// Helpers
const now = () => Date.now();

const EXPIRATION_MARGIN_MS = 55 * 60 * 1000; // 55 minutes

const isTokenExpired = (token: string | null): boolean => {
    if (!token) return true;
    try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        const expMs = payload.exp * 1000;
        return Date.now() + EXPIRATION_MARGIN_MS >= expMs;
    } catch {
        return true;
    }
};

let refreshTimeout: ReturnType<typeof setTimeout> | null = null;
function scheduleRefresh(callback: () => void) {
    if (refreshTimeout) clearTimeout(refreshTimeout);
    const last = parseInt(localStorage.getItem("lastRefresh") || "0", 10);
    const nowTime = now();
    const interval = 55 * 60 * 1000;
    const delay = Math.max(interval - (nowTime - last), 0);
    refreshTimeout = setTimeout(callback, delay);
}

// Listen to storage events for multi-tab sync
window.addEventListener("storage", (e) => {
    if (["user", "access", "refresh", "lastRefresh"].includes(e.key || "")) {
        useAuthStore.setState({
            user: getFromStorage("user", null),
            access: localStorage.getItem("access"),
            refresh: localStorage.getItem("refresh"),
            lastRefresh: localStorage.getItem("lastRefresh"),
        });
    }
});

type AuthState = {
    user: User | null;
    access: string | null;
    refresh: string | null;
    lastRefresh: string | null;
    isLoading: boolean;
    error: string | null;
    login: (username: string, password: string) => Promise<void>;
    refreshToken: () => Promise<void>;
    registerDirector: (username: string, password: string) => Promise<void>;
    logout: () => void;
};

export const useAuthStore = create<AuthState>((set, get) => ({
    user: getFromStorage<User | null>("user", null),
    access: localStorage.getItem("access"),
    refresh: localStorage.getItem("refresh"),
    lastRefresh: localStorage.getItem("lastRefresh"),
    isLoading: false,
    error: null,

    login: async (username, password) => {
        set({ isLoading: true, error: null });
        try {
            const { auth: tokens, user } = await authService.login(username, password);
            const current = now().toString();
            saveToStorage({ access: tokens.access, refresh: tokens.refresh, user, lastRefresh: current });
            set({ user, access: tokens.access, refresh: tokens.refresh, lastRefresh: current, isLoading: false });
            scheduleRefresh(() => get().refreshToken());
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Unknown error";
            set({ error: message, isLoading: false });
        }
    },

    refreshToken: async () => {
        const token = get().access;
        // If already expired or missing, attempt refresh, else reschedule
        if (!get().refresh) return;
        try {
            if (!isTokenExpired(token)) {
                scheduleRefresh(() => get().refreshToken());
                return;
            }
            const { access: newAccess } = await authService.refreshToken(get().refresh!);
            const current = now().toString();
            if (newAccess) {
                saveToStorage({ access: newAccess, lastRefresh: current });
                set({ access: newAccess, lastRefresh: current });
                scheduleRefresh(() => get().refreshToken());
            } else {
                get().logout();
            }
        } catch (err) {
            console.error("Token refresh failed:", err);
            get().logout();
        }
    },

    registerDirector: async (username, password) => {
        set({ isLoading: true, error: null });
        try {
            const { auth: tokens, user } = await authService.registerDirector(username, password);
            const current = now().toString();
            saveToStorage({ access: tokens.access, refresh: tokens.refresh, user, lastRefresh: current });
            set({ user, access: tokens.access, refresh: tokens.refresh, lastRefresh: current, isLoading: false });
            scheduleRefresh(() => get().refreshToken());
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Unknown error";
            set({ error: message, isLoading: false });
        }
    },

    logout: () => {
        removeKeys(["user", "access", "refresh", "lastRefresh"]);
        set({ user: null, access: null, refresh: null, lastRefresh: null, isLoading: false, error: null });
        if (refreshTimeout) clearTimeout(refreshTimeout);
    },
}));

export function initAuthStore() {
    useAuthStore.getState().refreshToken();
}

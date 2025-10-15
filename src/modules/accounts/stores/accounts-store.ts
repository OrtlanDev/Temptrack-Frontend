import { create } from "zustand";
import AccountService from "../services/account-service";
import type { Account } from "../types/Account";

export type AccountState = {
    accounts: Account[];
    isLoading: boolean;
    error: string | null;

    listAccounts: () => Promise<void>;
    getAccountById: (id: number) => Promise<void>;
    createAccount: (payload: Account) => Promise<void>;
    updateAccount: (id: number, payload: Account) => Promise<void>;
    deleteAccountById: (id: number) => Promise<void>;
};

export const useAccountStore = create<AccountState>((set, get) => ({
    currentAccount: null,
    accounts: [],
    isLoading: false,
    error: null,

    listAccounts: async () => {
        set({ isLoading: true, error: null });
        try {
            const data = await AccountService.listAccounts();
            set({ accounts: data, isLoading: false });
        } catch (err: any) {
            set({ error: err.message, isLoading: false });
        }
    },

    getAccountById: async (id) => {
        set({ isLoading: true, error: null });
        try {
            const data = await AccountService.getAccountById(id);
            // reemplazar o añadir en listado
            set((state) => ({
                accounts: state.accounts.filter((a) => a.id !== id).concat(data),
                isLoading: false,
            }));
        } catch (err: any) {
            set({ error: err.message, isLoading: false });
        }
    },

    createAccount: async (payload) => {
        set({ isLoading: true, error: null });
        try {
            const created = await AccountService.createAccount(payload);
            set((state) => ({
                accounts: [...state.accounts, created],
                isLoading: false,
            }));
        } catch (err: any) {
            set({ error: err.message, isLoading: false });
            throw err;
        }
    },

    updateAccount: async (id, payload) => {
        set({ isLoading: true, error: null });
        const previous = get().accounts;
        // actualización optimista
        set((state) => ({
            accounts: state.accounts.map((a) => (a.id === id ? { ...a, ...payload } : a)),
        }));
        try {
            const updated = await AccountService.updateAccount(id, payload);
            set((state) => ({
                accounts: state.accounts.map((a) => (a.id === id ? updated : a)),
                isLoading: false,
            }));
        } catch (err: any) {
            set({ accounts: previous, error: err.message, isLoading: false });
            throw err;
        }
    },

    deleteAccountById: async (id) => {
        set({ isLoading: true, error: null });
        const previous = get().accounts;
        set((state) => ({
            accounts: state.accounts.filter((a) => a.id !== id),
        }));
        try {
            await AccountService.deleteAccountById(id);
            set({ isLoading: false });
        } catch (err: any) {
            set({ accounts: previous, error: err.message, isLoading: false });
        }
    },
}));

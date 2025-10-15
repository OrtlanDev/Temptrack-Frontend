import axiosInstance from "@/api/axios-instance";
import type { Account } from "../types/Account";

async function getAccountInfo(): Promise<Account> {
    const res = await axiosInstance.get<Account>("/accounts/me/");
    return res.data;
}

async function updateAccountPassword(oldPassword: string, newPassword: string): Promise<Account> {
    const res = await axiosInstance.put<Account>("/accounts/me/password/", { oldPassword, newPassword });
    return res.data;
}

async function deleteAccount(password: string): Promise<void> {
    await axiosInstance.delete("/accounts/me/", { data: password });
}

async function listAccounts(): Promise<Account[]> {
    const res = await axiosInstance.get<Account[]>("/accounts/");
    return res.data;
}

async function getAccountById(id: number): Promise<Account> {
    const res = await axiosInstance.get<Account>(`/accounts/${id}/`);
    return res.data;
}

async function createAccount(payload: Account): Promise<Account> {
    const res = await axiosInstance.post<Account>("/accounts/", payload);
    return res.data;
}

async function updateAccount(id: number, payload: Account): Promise<Account> {
    const res = await axiosInstance.put<Account>(`/accounts/${id}/`, payload);
    return res.data;
}

async function deleteAccountById(id: number): Promise<void> {
    await axiosInstance.delete<void>(`/accounts/${id}/`);
}

export const AccountService = {
    getAccountInfo,
    updateAccountPassword,
    deleteAccount,
    listAccounts,
    getAccountById,
    createAccount,
    updateAccount,
    deleteAccountById,
};

export default AccountService;

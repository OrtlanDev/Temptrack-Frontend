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

export const AccountService = {
    getAccountInfo,
    updateAccountPassword,
    deleteAccount,
};

export default AccountService;

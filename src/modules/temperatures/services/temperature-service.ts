import axiosInstance from "@/api/axios-instance";
import type { Temperature } from "../types/temperature.types";

type ProvinceTemperature = {
    province: string;
    count: number;
    average_temperature: number;
    max_temperature: number;
    min_temperature: number;
};

export type TemperatureAnalytics = {
    date_range: { start: string | null; end: string | null };
    statistics: {
        total: { count: number; average: number; max: number; min: number };
        per_province: ProvinceTemperature[];
    };
};

async function getAllTemperatures(): Promise<Temperature[]> {
    const res = await axiosInstance.get<Temperature[]>("/temperatures/");
    return res.data;
}

async function getTemperatureById(id: number): Promise<Temperature> {
    const res = await axiosInstance.get<Temperature>(`/temperatures/${id}/`);
    return res.data;
}

async function createTemperature(data: Omit<Temperature, "id">): Promise<Temperature> {
    const res = await axiosInstance.post<Temperature>("/temperatures/", data);
    return res.data;
}

async function updateTemperature(id: number, data: Partial<Omit<Temperature, "id">>): Promise<Temperature> {
    const res = await axiosInstance.put<Temperature>(`/temperatures/${id}/`, data);
    return res.data;
}

async function deleteTemperature(id: number): Promise<void> {
    await axiosInstance.delete(`/temperatures/${id}/`);
}

async function getTemperatureAnalytics(): Promise<void> {
    await axiosInstance.get(`/temperatures/average/`);
}
export const temperatureService = {
    getAllTemperatures,
    getTemperatureById,
    createTemperature,
    updateTemperature,
    deleteTemperature,
    getTemperatureAnalytics,
};

export default temperatureService;

import axiosInstance from "@/api/axios-instance";
import type { Temperature } from "../types/temperatures.types";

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

export const temperatureService = {
    getAllTemperatures,
    getTemperatureById,
    createTemperature,
    updateTemperature,
    deleteTemperature,
};

export default temperatureService;

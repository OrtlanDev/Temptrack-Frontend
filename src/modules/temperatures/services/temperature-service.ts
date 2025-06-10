import axiosInstance from "@/api/axios-instance";
import type { CubaMapAnalytics } from "../types/map.types";
import type { Temperature } from "../types/temperature.types";

export type AnalyticsParams = {
    start?: string;
    end?: string;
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

export async function getAnalytics(params?: AnalyticsParams): Promise<CubaMapAnalytics> {
    const queryParams = new URLSearchParams();

    if (params?.start) queryParams.append("start", params.start);
    if (params?.end) queryParams.append("end", params.end);

    const url = `/temperatures/average/${queryParams.toString() ? `?${queryParams}` : ""}`;

    const response = await axiosInstance.get<CubaMapAnalytics>(url);
    return response.data;
}
export const temperatureService = {
    getAllTemperatures,
    getTemperatureById,
    createTemperature,
    updateTemperature,
    deleteTemperature,
    getAnalytics,
};

export default temperatureService;

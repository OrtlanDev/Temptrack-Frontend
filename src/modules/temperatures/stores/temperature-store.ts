import { create } from "zustand";
import temperatureService from "../services/temperature-service";
import type { Temperature } from "../types/temperature.types";

type TemperatureState = {
    temperatures: Temperature[];
    isLoading: boolean;
    error: string | null;

    fetchTemperatures: () => Promise<void>;
    addTemperature: (data: Omit<Temperature, "id">) => Promise<void>;
    updateTemperature: (data: Temperature) => Promise<void>;
    deleteTemperature: (id: number) => Promise<void>;
};

export const useTemperatureStore = create<TemperatureState>((set, get) => ({
    temperatures: [],
    isLoading: false,
    error: null,

    fetchTemperatures: async () => {
        set({ isLoading: true, error: null });
        try {
            const data = await temperatureService.getAllTemperatures();
            set({ temperatures: data, isLoading: false });
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
        }
    },

    addTemperature: async (newTemp) => {
        const previousTemps = get().temperatures;
        const tempProvisional: Temperature = {
            id: `temp-${Date.now()}`,
            value: newTemp.value,
            location: newTemp.location,
            timestamp: newTemp.timestamp,
        };

        set({
            temperatures: [...previousTemps, tempProvisional],
            error: null,
        });

        try {
            const created = await temperatureService.createTemperature(newTemp);
            set({
                temperatures: get().temperatures.map((t) => (t.id === tempProvisional.id ? created : t)),
            });
        } catch (error: any) {
            set({
                temperatures: previousTemps,
                error: error.message,
            });
            throw error;
        }
    },

    updateTemperature: async (payload) => {
        const { id, ...updatedData } = payload;
        const previousTemps = get().temperatures;

        set({
            temperatures: previousTemps.map((t) => (t.id === id ? { ...t, ...updatedData } : t)),
            error: null,
        });

        try {
            const updated = await temperatureService.updateTemperature(Number(id), updatedData);
            set({
                temperatures: get().temperatures.map((t) => (t.id === id ? updated : t)),
            });
        } catch (error: any) {
            set({
                temperatures: previousTemps,
                error: error.message,
            });
            throw error;
        }
    },

    deleteTemperature: async (id) => {
        const previousTemps = get().temperatures;

        set({
            temperatures: previousTemps.filter((t) => t.id !== id),
            error: null,
        });

        try {
            await temperatureService.deleteTemperature(id);
        } catch (error: any) {
            set({
                temperatures: previousTemps,
                error: error.message,
            });
        }
    },
}));

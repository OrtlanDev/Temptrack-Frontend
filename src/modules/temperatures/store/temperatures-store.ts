// src/modules/temperature/stores/useTemperatureStore.ts
import { create } from "zustand";
import temperatureService from "../services/temperatures-service";
import type { Temperature } from "../types/temperatures.types";

type TemperatureState = {
    temperatures: Temperature[];
    isLoading: boolean;
    error: string | null;

    fetchTemperatures: () => Promise<void>;
    addTemperature: (data: Omit<Temperature, "id">) => Promise<void>;
    updateTemperature: (id: number, data: Partial<Omit<Temperature, "id">>) => Promise<void>;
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
        set({ isLoading: true, error: null });
        try {
            const created = await temperatureService.createTemperature(newTemp);
            set({ temperatures: [...get().temperatures, created], isLoading: false });
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
        }
    },

    updateTemperature: async (id, updatedData) => {
        set({ isLoading: true, error: null });
        try {
            const updated = await temperatureService.updateTemperature(id, updatedData);
            set({
                temperatures: get().temperatures.map((t) => (t.id === id.toString() ? updated : t)),
                isLoading: false,
            });
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
        }
    },

    deleteTemperature: async (id) => {
        set({ isLoading: true, error: null });
        try {
            await temperatureService.deleteTemperature(id);
            set({
                temperatures: get().temperatures.filter((t) => t.id !== id.toString()),
                isLoading: false,
            });
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
        }
    },
}));

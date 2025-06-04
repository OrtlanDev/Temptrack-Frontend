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

    // addTemperature: async (newTemp) => {
    //     set({ isLoading: true, error: null });
    //     try {
    //         const created = await temperatureService.createTemperature(newTemp);
    //         set({ temperatures: [...get().temperatures, created], isLoading: false });
    //     } catch (error: any) {
    //         set({ error: error.message, isLoading: false });
    //     }
    // },
    addTemperature: async (newTemp) => {
        // Guardar snapshot del estado actual
        const previousTemps = get().temperatures;

        // Generar un ID provisional (por ejemplo, con timestamp)
        const tempProvisional: Temperature = {
            id: `temp-${Date.now()}`, // cadena única temporal
            value: newTemp.value,
            location: newTemp.location,
            timestamp: newTemp.timestamp,
        };

        // 1) Actualizar la UI inmediatamente (optimistic update)
        set({
            temperatures: [...previousTemps, tempProvisional],
            error: null,
        });

        try {
            // 2) Llamada real al backend
            const created = await temperatureService.createTemperature(newTemp);

            // 3) Reemplazar el provisional por el creado (con ID real)
            set({
                temperatures: get().temperatures.map((t) => (t.id === tempProvisional.id ? created : t)),
            });
        } catch (error: any) {
            // 4) Rollback: restaurar el estado previo y guardar el error
            set({
                temperatures: previousTemps,
                error: error.message,
            });
        }
    },

    // updateTemperature: async (id, updatedData) => {
    //     set({ isLoading: true, error: null });
    //     try {
    //         const updated = await temperatureService.updateTemperature(id, updatedData);
    //         set({
    //             temperatures: get().temperatures.map((t) => (t.id === id.toString() ? updated : t)),
    //             isLoading: false,
    //         });
    //     } catch (error: any) {
    //         set({ error: error.message, isLoading: false });
    //     }
    // },
    updateTemperature: async (id, updatedData) => {
        const previousTemps = get().temperatures;

        // 1) Aplicar el cambio localmente
        set({
            temperatures: previousTemps.map((t) => (t.id === id.toString() ? { ...t, ...updatedData } : t)),
            error: null,
        });

        try {
            // 2) Petición al backend
            const updated = await temperatureService.updateTemperature(id, updatedData);

            // 3) Asegurar que el estado quede alineado con la respuesta real
            set({
                temperatures: get().temperatures.map((t) => (t.id === id.toString() ? updated : t)),
            });
        } catch (error: any) {
            // 4) Rollback en caso de error
            set({
                temperatures: previousTemps,
                error: error.message,
            });
        }
    },

    // deleteTemperature: async (id) => {
    //     set({ isLoading: true, error: null });
    //     try {
    //         await temperatureService.deleteTemperature(id);
    //         set({
    //             temperatures: get().temperatures.filter((t) => t.id !== id.toString()),
    //             isLoading: false,
    //         });
    //     } catch (error: any) {
    //         set({ error: error.message, isLoading: false });
    //     }
    // },
    deleteTemperature: async (id) => {
        const previousTemps = get().temperatures;

        // 1) Quitamos localmente el elemento con ese id
        set({
            temperatures: previousTemps.filter((t) => t.id !== id.toString()),
            error: null,
        });

        try {
            // 2) Ejecutamos llamada al backend
            await temperatureService.deleteTemperature(id);
            // Si no hay retorno, ya no hace falta nada más
        } catch (error: any) {
            // 3) Rollback: reincorporar el elemento eliminado
            set({
                temperatures: previousTemps,
                error: error.message,
            });
        }
    },
}));

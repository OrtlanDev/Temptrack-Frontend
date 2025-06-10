import { create } from "zustand";
import temperatureService, { getAnalytics, type AnalyticsParams } from "../services/temperature-service";
import type { CubaMapAnalytics } from "../types/map.types";
import type { Temperature } from "../types/temperature.types";

type TemperatureState = {
    temperatures: Temperature[];
    analytics: CubaMapAnalytics | null;
    isLoading: boolean;
    error: string | null;

    fetchTemperatures: () => Promise<void>;
    fetchAnalytics: (params?: AnalyticsParams) => Promise<void>;
    addTemperature: (data: Omit<Temperature, "id">) => Promise<void>;
    updateTemperature: (data: Temperature) => Promise<void>;
    deleteTemperature: (id: number) => Promise<void>;
};

// export const useTemperatureStore = create<TemperatureState>((set, get) => ({
//     temperatures: [],
//     analytics: null,
//     isLoading: false,
//     error: null,

//     fetchTemperatures: async () => {
//         set({ isLoading: true, error: null });
//         try {
//             const data = await temperatureService.getAllTemperatures();
//             set({ temperatures: data, isLoading: false });
//         } catch (error: any) {
//             set({ error: error.message, isLoading: false });
//         }
//     },
//     fetchAnalytics: async (params?: AnalyticsParams) => {
//         set({ isLoading: true, error: null });
//         try {
//             const data = await temperatureService.getAnalytics(params);
//             set({ analytics: data, isLoading: false });
//         } catch (error: any) {
//             set({ error: error.message, isLoading: false });
//         }
//     },

//     addTemperature: async (newTemp) => {
//         const previousTemps = get().temperatures;
//         const tempProvisional: Temperature = {
//             id: `temp-${Date.now()}`,
//             value: newTemp.value,
//             location: newTemp.location,
//             timestamp: newTemp.timestamp,
//         };

//         set({
//             temperatures: [...previousTemps, tempProvisional],
//             error: null,
//         });

//         try {
//             const created = await temperatureService.createTemperature(newTemp);
//             set({
//                 temperatures: get().temperatures.map((t) => (t.id === tempProvisional.id ? created : t)),
//             });
//         } catch (error: any) {
//             set({
//                 temperatures: previousTemps,
//                 error: error.message,
//             });
//             throw error;
//         }
//     },

//     updateTemperature: async (payload) => {
//         const { id, ...updatedData } = payload;
//         const previousTemps = get().temperatures;

//         set({
//             temperatures: previousTemps.map((t) => (t.id === id ? { ...t, ...updatedData } : t)),
//             error: null,
//         });

//         try {
//             const updated = await temperatureService.updateTemperature(Number(id), updatedData);
//             set({
//                 temperatures: get().temperatures.map((t) => (t.id === id ? updated : t)),
//             });
//         } catch (error: any) {
//             set({
//                 temperatures: previousTemps,
//                 error: error.message,
//             });
//             throw error;
//         }
//     },

//     deleteTemperature: async (id) => {
//         const previousTemps = get().temperatures;

//         set({
//             temperatures: previousTemps.filter((t) => t.id !== id),
//             error: null,
//         });

//         try {
//             await temperatureService.deleteTemperature(id);
//         } catch (error: any) {
//             set({
//                 temperatures: previousTemps,
//                 error: error.message,
//             });
//         }
//     },
// }));
export const useTemperatureStore = create<TemperatureState>((set, get) => {
    const refreshAnalytics = async () => {
        const { analytics } = get();
        const range = analytics?.date_range;
        const params = {
            start: range?.start ?? undefined,
            end: range?.end ?? undefined,
        };

        const updated = await getAnalytics(params);
        set({ analytics: updated });
    };

    return {
        temperatures: [],
        analytics: null,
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

        fetchAnalytics: async (params?: AnalyticsParams) => {
            set({ isLoading: true, error: null });
            try {
                const data = await getAnalytics(params);
                set({ analytics: data, isLoading: false });
            } catch (error: any) {
                set({ error: error.message, isLoading: false });
            }
        },

        addTemperature: async (newTemp) => {
            const previousTemps = get().temperatures;
            const tempProvisional: Temperature = {
                id: `temp-${Date.now()}`,
                ...newTemp,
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
                await refreshAnalytics();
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
                await refreshAnalytics();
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
                await refreshAnalytics();
            } catch (error: any) {
                set({
                    temperatures: previousTemps,
                    error: error.message,
                });
            }
        },
    };
});

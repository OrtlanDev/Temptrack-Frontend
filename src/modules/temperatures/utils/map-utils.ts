import type { CubaMapAnalytics } from "../types/map.types";

const TEMP_MIN = -20;
const TEMP_MAX = 50;

export const getTemperatureValue = (
    provinceName: string,
    temperatureData: CubaMapAnalytics | null,
    selectedMode: string
): number | null => {
    const match = temperatureData?.statistics.per_province.find((p) => p.province === provinceName);
    if (!match) return null;

    switch (selectedMode) {
        case "average":
            return match.average_temperature;
        case "warm":
            return match.max_temperature;
        case "cold":
            return match.min_temperature;
        default:
            return null;
    }
};

export const getFillColor = (temp: number | null): string => {
    if (temp === null) return "#00000020";
    const ratio = (temp - TEMP_MIN) / (TEMP_MAX - TEMP_MIN);
    const r = Math.round(225 * ratio + 100 * (1 - ratio));
    const g = Math.round(150 * ratio + 180 * (1 - ratio));
    const b = Math.round(100 * ratio + 225 * (1 - ratio));
    return `rgb(${r},${g},${b})`;
};

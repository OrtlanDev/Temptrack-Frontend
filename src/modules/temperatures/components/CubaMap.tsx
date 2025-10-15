import { motion } from "framer-motion";
import type { Mode } from "fs";
import { useCallback, useEffect, useState } from "react";
import { provinces, type Province } from "../data/provinces";
import temperatureService from "../services/temperature-service";
import { useTemperatureStore } from "../stores/temperature-store";
import type { CubaMapAnalytics } from "../types/map.types";
import type { ProvinceStats } from "../types/province-stats.types";
import { getFillColor, getTemperatureValue } from "../utils/map-utils";
import ProvinceMap from "./ProvinceMap";

type CubaMapProps = {
    selectedMode: Mode;
    onProvinceSelect: (stats: ProvinceStats) => void;
};

export default function CubaMap({ selectedMode, onProvinceSelect }: CubaMapProps) {
    const [provinceList, setProvinceList] = useState(provinces.map((p) => ({ ...p, isActive: false })));
    const [temperatureData, setTemperatureData] = useState<CubaMapAnalytics | null>(null);
    const analyticsVersion = useTemperatureStore((s) => s.analytics);

    useEffect(() => {
        temperatureService
            .getAnalytics()
            .then((data) => setTemperatureData(data))
            .catch((err) => console.error("Error al cargar datos de temperatura", err));
    }, [analyticsVersion]);

    const handleClick = useCallback(
        (province: Province) => {
            setProvinceList((list) =>
                list.map((prov) => ({
                    ...prov,
                    isActive: prov.id === province.id,
                }))
            );
            // Buscamos sus estadísticas en temperatureData.statistics.per_province
            const stats = temperatureData?.statistics.per_province.find(
                (p) => p.province.toLowerCase() === province.name.toLowerCase()
            );
            if (stats) {
                onProvinceSelect(stats);
            }
        },
        [temperatureData, onProvinceSelect]
    );

    return (
        <motion.svg
            viewBox="0 0 780 280"
            className="h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
            {provinceList.map((province) => {
                const tempValue = getTemperatureValue(province.name, temperatureData, selectedMode);
                const fillColor = province.isActive ? "var(--map-province-active)" : getFillColor(tempValue);

                return (
                    <ProvinceMap
                        key={province.id}
                        province={province}
                        fill={fillColor}
                        stroke={
                            province.isActive
                                ? "var(--map-province-stroke-active)"
                                : "var(--map-province-stroke-inactive)"
                        }
                        onClick={() => handleClick(province)}
                        animate={{ fill: fillColor }}
                        label={() => {
                            // opcional: mismo cálculo que antes solo para mostrar la etiqueta
                            const data = temperatureData?.statistics.per_province.find(
                                (p) => p.province.toLowerCase() === province.name.toLowerCase()
                            );
                            const value =
                                selectedMode === "average"
                                    ? data?.average_temperature
                                    : selectedMode === "warm"
                                    ? data?.max_temperature
                                    : data?.min_temperature;
                            return value != null ? `${value.toFixed(1)}°` : "--°";
                        }}
                    />
                );
            })}
        </motion.svg>
    );
}

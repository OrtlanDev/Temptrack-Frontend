import { motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { provinces, type Province } from "../data/provinces";
import temperatureService from "../services/temperature-service";
import { useTemperatureStore } from "../stores/temperature-store";
import type { CubaMapAnalytics } from "../types/map.types";
import { getFillColor, getTemperatureValue } from "../utils/map-utils";
import ProvinceMap from "./ProvinceMap";

type CubaMapProps = {
    selectedMode: string;
};

const CubaMap = ({ selectedMode }: CubaMapProps) => {
    const [provinceList, setProvinceList] = useState<Province[]>(provinces.map((p) => ({ ...p })));
    const [temperatureData, setTemperatureData] = useState<CubaMapAnalytics | null>(null);
    const analytics = useTemperatureStore((state) => state.analytics);

    useEffect(() => {
        async function fetchTemperature() {
            try {
                const data = await temperatureService.getAnalytics();
                setTemperatureData(data);
            } catch (err) {
                console.error("Error al cargar datos de temperatura", err);
            }
        }
        fetchTemperature();
    }, [analytics]);

    const toggleProvince = useCallback((id: string) => {
        setProvinceList((list) =>
            list.map((prov) => ({
                ...prov,
                isActive: prov.id === id,
            }))
        );
    }, []);

    return (
        <motion.svg
            viewBox="0 0 780 280"
            className="h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
            {provinceList.map((province) => {
                const temp = getTemperatureValue(province.name, temperatureData, selectedMode);
                const fillColor = province.isActive ? "var(--map-province-active)" : getFillColor(temp);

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
                        onClick={() => toggleProvince(province.id)}
                        animate={{ fill: fillColor }}
                        label={() => {
                            const data = temperatureData?.statistics.per_province.find(
                                (p) => p.province.toLowerCase() === province.name.toLowerCase()
                            );

                            const temp =
                                selectedMode === "average"
                                    ? data?.average_temperature
                                    : selectedMode === "warm"
                                    ? data?.max_temperature
                                    : data?.min_temperature;

                            return temp !== undefined && temp !== null ? `${temp.toFixed(1)}°` : "--°";
                        }}
                    />
                );
            })}
        </motion.svg>
    );
};

export default CubaMap;

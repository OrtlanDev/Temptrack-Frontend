import axiosInstance from "@/api/axios-instance";
import { AnimatePresence, motion } from "framer-motion";
import { Thermometer, ThermometerSnowflake, ThermometerSun } from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import { Title } from "../common/components/Text";
import ToggleButton from "./components/MapButton";
import MapLabel from "./MapLabel";
import RegionPath from "./Province";
import ProvinceTooltip from "./ProvinceTooltip";
import { provinces, type Province } from "./types/provinces";

// Tipos
type Mode = "average" | "warm" | "cold";

type ProvinceTemperature = {
    province: string;
    count: number;
    average_temperature: number;
    max_temperature: number;
    min_temperature: number;
};

type TemperatureAnalytics = {
    date_range: { start: string | null; end: string | null };
    statistics: {
        total: { count: number; average: number; max: number; min: number };
        per_province: ProvinceTemperature[];
    };
};

// Config de botones
const BUTTON_CONFIG = [
    { mode: "average" as const, label: "Promedio", Icon: Thermometer },
    { mode: "warm" as const, label: "Más cálidas", Icon: ThermometerSun },
    { mode: "cold" as const, label: "Más frías", Icon: ThermometerSnowflake },
];

// Constantes térmicas
const TEMP_MIN = -20;
const TEMP_MAX = 50;

const CubaMap: React.FC = () => {
    const [provinceList, setProvinceList] = useState<Province[]>(provinces.map((p) => ({ ...p })));
    const [selectedMode, setSelectedMode] = useState<Mode>("average");
    const [temperatureData, setTemperatureData] = useState<TemperatureAnalytics | null>(null);
    const [hoveredProvince, setHoveredProvince] = useState<Province | null>(null);
    const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

    // Fetch inicial
    useEffect(() => {
        async function fetchTemperature() {
            try {
                const { data } = await axiosInstance.get<TemperatureAnalytics>("/temperatures/average/");
                setTemperatureData(data);
            } catch (err) {
                console.error("Error al cargar datos de temperatura", err);
            }
        }
        fetchTemperature();
    }, []);

    const toggleProvince = useCallback((id: string) => {
        setProvinceList((list) =>
            list.map((prov) => ({
                ...prov,
                isActive: prov.id === id,
            }))
        );
    }, []);

    const handleModeClick = useCallback((mode: Mode) => {
        setSelectedMode(mode);
    }, []);

    const handleHoverStart = (e: React.MouseEvent<SVGPathElement>, province: Province) => {
        const svgRect = e.currentTarget.ownerSVGElement!.getBoundingClientRect();
        setTooltipPos({
            x: e.clientX - svgRect.left + 120,
            y: e.clientY - svgRect.top - 120,
        });
        setHoveredProvince(province);
    };

    const handleHoverEnd = () => setHoveredProvince(null);

    const getTemperatureValue = (provinceName: string): number | null => {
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

    const getFillColor = (temp: number | null): string => {
        if (temp === null) return "#ccc";
        const ratio = (temp - TEMP_MIN) / (TEMP_MAX - TEMP_MIN);
        const r = Math.round(255 * ratio + 100 * (1 - ratio));
        const g = Math.round(120 * ratio + 180 * (1 - ratio));
        const b = Math.round(100 * ratio + 255 * (1 - ratio));
        return `rgb(${r},${g},${b})`;
    };

    return (
        <div className="flex flex-col w-full h-full">
            <div className="flex-between">
                <Title title="Mapa Térmico" />
                <div className="flex-center neumorphic rounded-full p-4 space-x-2">
                    {BUTTON_CONFIG.map(({ mode, label, Icon }) => (
                        <ToggleButton
                            key={mode}
                            isActive={selectedMode === mode}
                            onClick={() => handleModeClick(mode)}
                            label={label}
                            Icon={Icon}
                        />
                    ))}
                </div>
            </div>

            <motion.svg
                viewBox="0 0 780 280"
                className="h-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                {provinceList.map((province) => {
                    const temp = getTemperatureValue(province.name);
                    const fillColor = province.isActive ? "var(--map-province-active)" : getFillColor(temp);

                    return (
                        <RegionPath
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
                            onHoverStart={(e) => handleHoverStart(e, province)}
                            onHoverEnd={handleHoverEnd}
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
                            renderLabel={({ x, y, label }) => <MapLabel x={x} y={y} label={label()} />}
                        />
                    );
                })}
            </motion.svg>

            <AnimatePresence>
                {hoveredProvince && (
                    <ProvinceTooltip
                        key={hoveredProvince.id}
                        province={hoveredProvince}
                        position={tooltipPos}
                        temperature={getTemperatureValue(hoveredProvince.name)}
                        mode={selectedMode}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default CubaMap;

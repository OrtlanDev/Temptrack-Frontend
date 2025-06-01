import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import RegionPath from "./Province";
import { provinces, type Province } from "./provinces";
import ProvinceTooltip from "./ProvinceTooltip";

const CubaMap: React.FC = () => {
    const [provinceList, setProvinceList] = useState<Province[]>(() => provinces.map((p) => ({ ...p })));

    const toggleProvince = (id: string) => {
        const updated = provinceList.map((province) =>
            province.id === id ? { ...province, isActive: !province.isActive } : province
        );
        setProvinceList(updated);
    };
    // Relative position of the tooltip
    const TOOLTIP_LEFT = 120;
    const TOOLTIP_TOP = -120;

    // Province currently in Hover
    const [hoveredProvince, setHoveredProvince] = useState<Province | null>(null);

    // Mouse position (coordinates related to the container) for tooltip
    const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

    // Initial position
    const handleHoverStart = (e: React.MouseEvent<SVGPathElement>, province: Province) => {
        // Position within the container
        const svgRect = (e.currentTarget as SVGPathElement).ownerSVGElement!.getBoundingClientRect();
        setTooltipPos({ x: e.clientX - svgRect.left + TOOLTIP_LEFT, y: e.clientY - svgRect.top - TOOLTIP_TOP });
        setHoveredProvince(province);
    };

    // Hide the tooltip
    const handleHoverEnd = () => {
        setHoveredProvince(null);
    };

    // const activeProvinces = provinceList.filter((p) => p.isActive);

    return (
        <div className="w-full max-w-4xl mx-auto p-4">
            <motion.svg
                viewBox="0 0 800 280"
                className="w-full h-auto border border-gray-100 scale-110 p-4 mt-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <defs>
                    <filter id="map-outline-shadow" x="-50%" y="-50%" width="200%" height="200%">
                        <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="dilated" />
                        <feGaussianBlur in="dilated" stdDeviation="0" result="blurred" />
                        <feFlood floodColor="rgba(122, 171, 217, .5)" result="flooded" />
                        <feComposite in="flooded" in2="blurred" operator="in" result="shadow" />
                        <feOffset in="shadow" dx="-1" dy="3" result="offset-shadow" />
                        <feMerge>
                            <feMergeNode in="offset-shadow" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                <g filter="url(#map-outline-shadow)">
                    {provinceList.map((province) => (
                        <RegionPath
                            key={province.id}
                            id={province.id}
                            name={province.name}
                            coordinates={province.coordinates}
                            fill={province.isActive ? "var(--map-province-active)" : "var(--map-province-inactive)"}
                            stroke={
                                province.isActive
                                    ? "var(--map-province-stroke-active)"
                                    : "var(--map-province-stroke-inactive)"
                            }
                            onClick={() => toggleProvince(province.id)}
                            animate={{
                                fill: province.isActive ? "var(--map-province-active)" : "var(--map-province-inactive)",
                            }}
                            province={province}
                            onHoverStart={handleHoverStart}
                            onHoverEnd={handleHoverEnd}
                        />
                    ))}
                </g>
            </motion.svg>
            <AnimatePresence>
                {hoveredProvince && (
                    <ProvinceTooltip key={hoveredProvince.id} province={hoveredProvince} position={tooltipPos} />
                )}
            </AnimatePresence>
        </div>
    );
};

export default CubaMap;

{
    /* panel de provincias activas */
}
{
    /* <div className="mt-6 p-4 bg-white rounded-lg shadow">
                <h3 className="text-lg font-bold mb-3">Provincias activas:</h3>
                <div className="flex flex-wrap gap-2">
                    {activeProvinces.map((province) => (
                        <motion.span
                            key={province.id}
                            className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm flex items-center"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            whileHover={{ scale: 1.05 }}
                        >
                            {province.name}
                            <button onClick={() => toggleProvince(province.id)} className="ml-2 text-xs font-bold">
                                ✕
                            </button>
                        </motion.span>
                    ))}

                    {activeProvinces.length === 0 && (
                        <p className="text-gray-500 text-sm">Ninguna provincia seleccionada</p>
                    )}
                </div>

                <div className="mt-4">
                    <button
                        onClick={() => {
                            console.log("Provincias activas:", activeProvinces);
                            alert(
                                `Datos climáticos solicitados para: ${activeProvinces.map((p) => p.name).join(", ")}`
                            );
                        }}
                        disabled={activeProvinces.length === 0}
                        className={`px-4 py-2 rounded-md ${
                            activeProvinces.length > 0
                                ? "bg-blue-600 text-white hover:bg-blue-700"
                                : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                    >
                        Obtener datos climáticos
                    </button>
                </div>
            </div> */
}

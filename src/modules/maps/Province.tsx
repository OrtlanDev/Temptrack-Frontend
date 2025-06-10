// Province.tsx
import { motion, type MotionProps } from "framer-motion";
import React from "react";
import type { Province } from "./types/provinces";

export type LabelParams = {
    x: number;
    y: number;
    label: string;
};

type RegionPathProps = {
    province: Province;
    fill: string;
    stroke: string;
    animate: MotionProps["animate"];
    onClick: () => void;
    onHoverStart: (e: React.MouseEvent<SVGPathElement>) => void;
    onHoverEnd: () => void;
    label: () => string;
    renderLabel?: (params: LabelParams) => React.ReactNode;
};

const RegionPath: React.FC<RegionPathProps> = ({
    province,
    fill,
    stroke,
    animate,
    onClick,
    onHoverStart,
    onHoverEnd,
    label,
    renderLabel,
}) => {
    // Usamos directamente las coordenadas del centro precomputadas
    const { x, y } = province;

    return (
        <g>
            <motion.path
                id={province.id}
                d={province.coordinates}
                fill={fill}
                stroke={stroke}
                strokeWidth={0.5}
                className="cursor-pointer hover:opacity-75 transition-all"
                onClick={onClick}
                onMouseEnter={onHoverStart}
                onMouseLeave={onHoverEnd}
                animate={animate}
                transition={{ duration: 0.3 }}
            />

            {renderLabel ? (
                renderLabel({ x, y, label })
            ) : (
                <text
                    x={x}
                    y={y}
                    textAnchor="middle"
                    alignmentBaseline="central"
                    style={{ pointerEvents: "none", fontSize: 12, fill: "#333" }}
                >
                    {label()}
                </text>
            )}
        </g>
    );
};

export default RegionPath;

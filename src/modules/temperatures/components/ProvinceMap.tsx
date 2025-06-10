import type { LabelParams } from "@/modules/maps/types/label";
import { motion, type MotionProps } from "framer-motion";
import React from "react";
import type { Province } from "../data/provinces";

type ProvinceMapProps = {
    province: Province;
    fill: string;
    stroke: string;
    animate: MotionProps["animate"];
    onClick: () => void;
    label: () => string;
    renderLabel?: (params: LabelParams) => React.ReactNode;
};

type LabelParams = {
    x: number;
    y: number;
    label: string;
};

const ProvinceMap: React.FC<ProvinceMapProps> = ({ province, fill, stroke, animate, onClick, label }) => {
    const { x, y } = province;

    return (
        <g>
            {/* province */}
            <motion.path
                id={province.id}
                d={province.coordinates}
                fill={fill}
                stroke={stroke}
                strokeWidth={0.5}
                className="cursor-pointer hover:opacity-85 transition-all"
                onClick={onClick}
                animate={animate}
                transition={{ duration: 0.15 }}
            />
            {/* label */}
            <text
                x={x}
                y={y}
                textAnchor="middle"
                alignmentBaseline="central"
                style={{ pointerEvents: "none" }}
                className="font-semibold text-xs fill-white "
            >
                {label()}
            </text>
        </g>
    );
};

export default ProvinceMap;

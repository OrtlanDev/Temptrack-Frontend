// CustomLabel.tsx
import React from "react";
import type { LabelParams } from "./Province";

const MapLabel: React.FC<LabelParams> = ({ x, y, label }) => (
    <g transform={`translate(${x}, ${y})`}>
        <text x={0} y={0} textAnchor="middle" alignmentBaseline="central" className="font-semibold text-xs fill-white ">
            {label}
        </text>
    </g>
);

export default MapLabel;

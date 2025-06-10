// import { motion } from "framer-motion";
// import React from "react";
// import type { Province } from "./types/provinces";

// interface ProvinceTooltipProps {
//     province: Province;
//     position: { x: number; y: number };
// }

// const tooltipVariants = {
//     initial: {
//         opacity: 0,
//         scale: 0.95,
//         y: 20,
//     },
//     animate: {
//         opacity: 1,
//         scale: 1,
//         y: 0,
//         filter: "blur(0px)",
//         transition: {
//             stiffness: 300,
//             damping: 22,
//             duration: 0.35,
//             delay: 0.325,
//         },
//     },
//     exit: {
//         opacity: 0,
//         scale: 0.95,
//         y: 12,
//         // filter: "blur(4px)",
//         transition: {
//             duration: 0.18,
//             ease: "easeIn",
//         },
//     },
// };

// const ProvinceTooltip: React.FC<ProvinceTooltipProps> = ({ province, position }) => {
//     return (
//         <motion.div
//             className="
//             flex flex-col gap-2
//         absolute
//         pointer-events-none
//         bg-white/70 backdrop-blur-sm
//         border border-gray-200
//         rounded-lg
//         shadow-lg
//         text-sm text-gray-800
//         px-3 py-2
//         z-10
//       "
//             style={{
//                 top: position.y,
//                 left: position.x,
//                 transform: "translate(-50%, -100%)",
//                 whiteSpace: "nowrap",
//             }}
//             variants={tooltipVariants}
//             initial="initial"
//             animate="animate"
//             exit="exit"
//             layout
//         >
//             <p className="font-semibold uppercase">{province.name}</p>
//             <p>
//                 Promedio: <span className="font-medium">25°C</span>
//             </p>
//             <p>
//                 Máxima: <span className="font-medium">38°C</span>
//             </p>
//             <p>
//                 Mínima: <span className="font-medium">10°C</span>
//             </p>
//         </motion.div>
//     );
// };

// export default ProvinceTooltip;
import { motion } from "framer-motion";
import React from "react";
import type { Province } from "./types/provinces";

type Mode = "average" | "warm" | "cold";

interface ProvinceTooltipProps {
    province: Province;
    position: { x: number; y: number };
    temperature?: number | null;
    mode: Mode;
}

const tooltipVariants = {
    initial: {
        opacity: 0,
        scale: 0.95,
        y: 20,
    },
    animate: {
        opacity: 1,
        scale: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            stiffness: 300,
            damping: 22,
            duration: 0.35,
            delay: 0.325,
        },
    },
    exit: {
        opacity: 0,
        scale: 0.95,
        y: 12,
        transition: {
            duration: 0.18,
            ease: "easeIn",
        },
    },
};

const modeLabel: Record<Mode, string> = {
    average: "Promedio",
    warm: "Máxima",
    cold: "Mínima",
};

const ProvinceTooltip: React.FC<ProvinceTooltipProps> = ({ province, position, temperature, mode }) => {
    const label = modeLabel[mode];

    return (
        <motion.div
            className="absolute pointer-events-none z-10
                 flex flex-col gap-2 px-3 py-2 text-sm text-gray-800
                 bg-white/70 backdrop-blur-sm border border-gray-200
                 rounded-lg shadow-lg"
            style={{
                top: position.y,
                left: position.x,
                transform: "translate(-50%, -100%)",
                whiteSpace: "nowrap",
            }}
            variants={tooltipVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            layout
        >
            <p className="font-semibold uppercase">{province.name}</p>
            <p>
                {label}:{" "}
                <span className="font-medium">
                    {temperature != null ? `${temperature.toFixed(1)}°C` : "No disponible"}
                </span>
            </p>
        </motion.div>
    );
};

export default ProvinceTooltip;

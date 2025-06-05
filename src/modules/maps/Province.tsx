import { motion, type MotionProps } from "framer-motion";
import type { Province } from "./provinces";

interface RegionPathProps {
    id: number;
    province: Province;
    name: string;
    coordinates: string;
    fill: string;
    stroke: string;
    animate?: MotionProps["animate"];
    onClick?: (event: React.MouseEvent<SVGPathElement>) => void;
    onHoverStart: (e: React.MouseEvent<SVGPathElement>, province: Province) => void;
    onHoverEnd: () => void;
}

const RegionPath: React.FC<RegionPathProps> = ({
    id,
    province,
    name,
    coordinates,
    stroke,
    fill,
    animate,
    onClick,
    onHoverStart,
    onHoverEnd,
}) => {
    return (
        <motion.path
            id={id}
            data-name={name}
            d={coordinates}
            fill={fill}
            stroke={stroke}
            strokeWidth={0.5}
            className="cursor-pointer hover:opacity-75! transition-all"
            onClick={onClick}
            transition={{ duration: 0.3 }}
            animate={animate}
            onMouseEnter={(e) => onHoverStart(e, province)}
            onMouseLeave={() => onHoverEnd()}
        />
    );
};

export default RegionPath;

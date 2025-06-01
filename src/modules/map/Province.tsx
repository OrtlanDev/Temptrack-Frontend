import { motion, type MotionProps } from "framer-motion";

interface RegionPathProps {
    id: string;
    name: string;
    coordinates: string;
    fill: string;
    stroke: string;
    onClick?: (event: React.MouseEvent<SVGPathElement>) => void;
    animate?: MotionProps["animate"];
}

const RegionPath: React.FC<RegionPathProps> = ({ id, name, coordinates, stroke, fill, onClick, animate }) => {
    return (
        <motion.path
            id={id}
            data-name={name}
            d={coordinates}
            fill={fill}
            stroke={stroke}
            strokeWidth={0.5}
            className="cursor-pointer hover:opacity-90 transition-opacity"
            onClick={onClick}
            transition={{ duration: 0.3 }}
            animate={animate}
        />
    );
};

export default RegionPath;

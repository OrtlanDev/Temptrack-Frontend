// Pressable.tsx
import { motion } from "framer-motion";
import { type MouseEventHandler, type ReactNode } from "react";

interface PressableProps {
    onClick?: MouseEventHandler;
    children: ReactNode;
    scale?: number;
    className?: string;
}

export default function Pressable({ onClick, children, className = "", scale = 0.95 }: PressableProps) {
    return (
        <motion.div
            whileTap={{ scale: scale }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onClick={onClick}
            className={className}
            style={{ display: "inline-block" }}
        >
            {children}
        </motion.div>
    );
}

import { motion } from "framer-motion";

type DashboardSectionProps = {
    children: React.ReactNode;
    className?: string;
    delay?: number;
};

export default function DashboardSection({ children, className = "", delay = 0.325 }: DashboardSectionProps) {
    return (
        <motion.section
            className={`container glass c-shadow-md overflow-hidden ${className}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay }}
        >
            {children}
        </motion.section>
    );
}

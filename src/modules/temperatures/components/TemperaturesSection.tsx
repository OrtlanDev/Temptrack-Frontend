import { Title } from "@/components/Text";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useTemperatureStore } from "../store/temperatures-store";
import type { Temperature } from "../types/temperatures.types";
import TemperaturesForm from "./TemperaturesForm";
import TemperatureTable from "./TemperaturesTable";

const formVariants = {
    hidden: { opacity: 0, y: -20, scale: 0.98, filter: "blur(4px)" },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        transition: {
            duration: 0.38,
            ease: [0.22, 1, 0.36, 1],
        },
    },
    exit: {
        opacity: 0,
        y: -20,
        scale: 0.98,
        filter: "blur(4px)",
        transition: {
            duration: 0.25,
            ease: [0.55, 0, 0.55, 0.2],
        },
    },
};

export default function TemperaturesSection() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedTemperature, setSelectedTemperature] = useState<Temperature | null>(null);

    const addTemperature = useTemperatureStore((state) => state.addTemperature);
    const updateTemperature = useTemperatureStore((state) => state.updateTemperature);

    const handleAddClick = () => {
        // Si abrimos para “añadir”, limpiamos la selección
        setSelectedTemperature(null);
        setIsOpen((prev) => !prev);
    };

    const handleRowClick = (temperature: Temperature) => {
        // Abrir formulario en modo edición con datos precargados
        setSelectedTemperature(temperature);
        setIsOpen(true);
    };

    const handleSave = async (payload: Temperature | Omit<Temperature, "id">) => {
        if ("id" in payload) {
            // Modo edición
            await updateTemperature(payload);
        } else {
            // Modo creación
            await addTemperature(payload);
        }
        setSelectedTemperature(null);
        setIsOpen(false);
    };

    return (
        <>
            <div className="flex flex-col mb-4">
                <div className="flex-between mb-2">
                    <Title title="Registro de Temperaturas" />
                    <motion.div whileTap={{ scale: 0.95 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                        <Button
                            onClick={handleAddClick}
                            variant={isOpen ? "destructive" : "default"}
                            className="rounded-full min-w-16 shadow-sm active:shadow-none transition-colors"
                        >
                            <motion.div
                                animate={{ rotate: isOpen ? 45 : 0 }}
                                transition={{ duration: 0.25, ease: "easeInOut" }}
                            >
                                <Plus size={16} />
                            </motion.div>
                        </Button>
                    </motion.div>
                </div>

                <div style={{ minHeight: isOpen ? 200 : 0, transition: "min-height 0.3s cubic-bezier(0.22,1,0.36,1)" }}>
                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                key="form"
                                variants={formVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                style={{ willChange: "opacity, transform, filter" }}
                            >
                                <TemperaturesForm initialData={selectedTemperature} onSave={handleSave} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
            <TemperatureTable onRowClick={handleRowClick} />
        </>
    );
}

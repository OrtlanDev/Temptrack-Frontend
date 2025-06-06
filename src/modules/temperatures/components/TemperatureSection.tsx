import { showToast } from "@/components/ShowToast";
import { Title } from "@/components/Text";
import { SuccessToaster } from "@/components/Toast";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Pressable from "@/modules/animations/PressableAnimation";
import DashboardSection from "@/modules/dashboard/components/DashboardSection";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { useTemperatureStore } from "../stores/temperature-store";
import type { Temperature } from "../types/temperature.types";
import TemperatureForm from "./TemperatureForm";
import TemperatureTable from "./TemperatureTable";

type TemperaturesSectionProps = {
    className?: string;
};

type HeaderProps = {
    isOpen: boolean;
    handleAddClick: () => void;
};

type FormProps = {
    isOpen: boolean;
    selectedTemperature: Temperature | null;
    handleSave: (payload: Temperature | Omit<Temperature, "id">) => Promise<void>;
    handleDelete: (id: number) => Promise<void>;
};

type TableProps = {
    onRowClick: (temperature: Temperature) => void;
};

const FORM_VARIANTS = {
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

export default function TemperatureSection({ className = "" }: TemperaturesSectionProps) {
    const [isFormOpen, setFormOpen] = useState(false);
    const [selectedTemperature, setSelectedTemperature] = useState<Temperature | null>(null);

    const addTemperature = useTemperatureStore((state) => state.addTemperature);
    const updateTemperature = useTemperatureStore((state) => state.updateTemperature);
    const deleteTemperature = useTemperatureStore((state) => state.deleteTemperature);

    const handleAddClick = useCallback(() => {
        setSelectedTemperature(null);
        setFormOpen((prev) => !prev);
    }, []);

    const handleRowClick = useCallback((temperature: Temperature) => {
        setSelectedTemperature(temperature);
        setFormOpen(true);
    }, []);

    const handleSave = useCallback(
        async (payload: Temperature | Omit<Temperature, "id">) => {
            try {
                if ("id" in payload) {
                    await updateTemperature(payload);
                    showToast("success", "Temperatura actualizada", "Registro actualizado exitosamente.");
                    setFormOpen(false);
                } else {
                    await addTemperature(payload);
                    toast.custom(() => (
                        <SuccessToaster title="Temperatura registrada" description="Registro creado exitosamente." />
                    ));
                }
            } catch (error) {
                showToast("error", "Problemas de conexión", "Revise su conexión o intentelo más tarde.");
                console.error(error);
            } finally {
                setSelectedTemperature(null);
            }
        },
        [addTemperature, updateTemperature]
    );

    const handleDelete = useCallback(
        async (id: number) => {
            try {
                await deleteTemperature(id);
                showToast("success", "Temperatura eliminada", "Registro eliminado exitosamente.");
                setFormOpen(false);
            } catch (error) {
                showToast("error", "Problemas de conexión", "No se pudo eliminar el registro. Inténtelo más tarde.");
                console.error(error);
            } finally {
                setSelectedTemperature(null);
            }
        },
        [deleteTemperature]
    );
    return (
        <DashboardSection className={className}>
            <div className="flex flex-col gap-6">
                <Header isOpen={isFormOpen} handleAddClick={handleAddClick} />
                <Form
                    isOpen={isFormOpen}
                    selectedTemperature={selectedTemperature}
                    handleSave={handleSave}
                    handleDelete={handleDelete}
                />
            </div>
            <Table onRowClick={handleRowClick} />
        </DashboardSection>
    );
}

function Header({ isOpen, handleAddClick }: HeaderProps) {
    return (
        <div className="flex-between">
            <Title title="Registro de Temperaturas" />
            <Pressable>
                <Button
                    onClick={handleAddClick}
                    className={cn(
                        isOpen && "btn-destructive",
                        "rounded-full min-w-16 shadow-sm active:shadow-none transition-colors"
                    )}
                >
                    <motion.div
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                        <Plus size={16} />
                    </motion.div>
                </Button>
            </Pressable>
        </div>
    );
}

function Form({ isOpen, selectedTemperature, handleSave, handleDelete }: FormProps) {
    return (
        <div
            style={{
                minHeight: isOpen ? 200 : 0,
                transition: "min-height .5s cubic-bezier(0.22,1,0.36,1)",
            }}
        >
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        key="form"
                        variants={FORM_VARIANTS}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        style={{ willChange: "opacity, transform, filter" }}
                        className="mb-6"
                    >
                        <TemperatureForm
                            initialData={selectedTemperature}
                            onSave={handleSave}
                            onDelete={handleDelete}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function Table({ onRowClick }: TableProps) {
    return (
        <div className=" min-h-0 h-full overflow-y-auto overflow-x-hidden scrollbar-custom">
            <TemperatureTable onRowClick={onRowClick} />
        </div>
    );
}

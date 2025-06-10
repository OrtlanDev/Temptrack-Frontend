// ToggleButton.tsx
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import React from "react";

interface ToggleButtonProps {
    isActive: boolean;
    onClick: () => void;
    label: string;
    Icon: React.FC<React.SVGProps<SVGSVGElement>>;
    // Opcional: si quieres deshabilitar un botón en algún caso, puedes añadir `disabled?: boolean`
}

const ToggleButton: React.FC<ToggleButtonProps> = ({ isActive, onClick, label, Icon }) => {
    // Clases base; adapta según tu tema/neumorphism
    const baseClasses = "map-btn";
    const activeClasses = isActive
        ? "bg-sky-200 text-white shadow-md"
        : "bg-transparent text-gray-600 hover:bg-gray-200 max-w-9";
    return (
        <Button className={cn(baseClasses, activeClasses)} onClick={onClick} aria-pressed={isActive} title={label}>
            <Icon aria-hidden="true" />
            {isActive && <span>{label}</span>}
        </Button>
    );
};

export default ToggleButton;

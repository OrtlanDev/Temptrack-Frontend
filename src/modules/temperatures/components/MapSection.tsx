import { Title } from "@/modules/common/components/Text";
import ToggleButton from "@/modules/temperatures/components/MapButton";
import { Thermometer, ThermometerSnowflake, ThermometerSun } from "lucide-react";
import { useCallback, useState } from "react";
import CubaMap from "./CubaMap";
import DateRangeForm from "./DateRangeForm";

type Mode = "average" | "warm" | "cold";

const BUTTON_CONFIG = [
    { mode: "average" as const, label: "Promedio", Icon: Thermometer },
    { mode: "warm" as const, label: "Máximas", Icon: ThermometerSun },
    { mode: "cold" as const, label: "Mínimas", Icon: ThermometerSnowflake },
];

export default function MapSection() {
    const [selectedMode, setSelectedMode] = useState<Mode>("average");

    const handleModeClick = useCallback((mode: Mode) => {
        setSelectedMode(mode);
    }, []);

    return (
        <div className="flex flex-col w-full h-full relative">
            <Title title="Mapa Térmico" />
            <CubaMap selectedMode={selectedMode} />

            <div className="flex flex-col">
                <div className="flex justify-between items-end">
                    <div className="">
                        <DateRangeForm />
                    </div>
                    <div className="flex-center neumorphic rounded-full p-4 space-x-2">
                        {BUTTON_CONFIG.map(({ mode, label, Icon }) => (
                            <ToggleButton
                                key={mode}
                                isActive={selectedMode === mode}
                                onClick={() => handleModeClick(mode)}
                                label={label}
                                Icon={Icon}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

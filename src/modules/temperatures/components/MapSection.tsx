import { Title } from "@/modules/common/components/Text";
import ToggleButton from "@/modules/temperatures/components/MapButton";
import { Thermometer, ThermometerSnowflake, ThermometerSun } from "lucide-react";
import { useCallback, useState } from "react";
import CubaMap from "./CubaMap";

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
        <div className="flex flex-col w-full h-full">
            <div className="flex-between">
                <Title title="Mapa Térmico" />
                {/* <div>
                    <DateRangeForm />
                </div> */}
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
            <CubaMap selectedMode={selectedMode} />
        </div>
    );
}

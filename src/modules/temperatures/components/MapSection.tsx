// import { Title } from "@/modules/common/components/Text";
// import DashboardSection from "@/modules/dashboard/components/DashboardSection";
// import ToggleButton from "@/modules/temperatures/components/MapButton";
// import { Thermometer, ThermometerSnowflake, ThermometerSun } from "lucide-react";
// import { useCallback, useState } from "react";
// import CubaMap from "./CubaMap";

// type Mode = "average" | "warm" | "cold";

// const BUTTON_CONFIG = [
//     { mode: "average" as const, label: "Promedio", Icon: Thermometer },
//     { mode: "warm" as const, label: "Máximas", Icon: ThermometerSun },
//     { mode: "cold" as const, label: "Mínimas", Icon: ThermometerSnowflake },
// ];

// export default function MapSection() {
//     const [selectedMode, setSelectedMode] = useState<Mode>("average");

//     const handleModeClick = useCallback((mode: Mode) => {
//         setSelectedMode(mode);
//     }, []);

//     return (
//         <>
//             <DashboardSection className="lg:col-start-1 lg:col-end-3 lg:row-start-1 lg:row-end-3">
//                 <div className="flex flex-col w-full h-full relative">
//                     <Title title="Mapa Térmico" />
//                     <CubaMap selectedMode={selectedMode} />

//                     <div className="flex flex-col">
//                         <div className="flex justify-between items-end">
//                             <div className="hidden">{/* <DateRangeForm /> */}</div>
//                             <div className="flex-center neumorphic rounded-full p-4 space-x-2">
//                                 {BUTTON_CONFIG.map(({ mode, label, Icon }) => (
//                                     <ToggleButton
//                                         key={mode}
//                                         isActive={selectedMode === mode}
//                                         onClick={() => handleModeClick(mode)}
//                                         label={label}
//                                         Icon={Icon}
//                                     />
//                                 ))}
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </DashboardSection>
//             <DashboardSection delay={0.5} className="container glass c-shadow-lg col-start-1 col-end-3">
//                 <div>hhh</div>
//             </DashboardSection>
//         </>
//     );
// }
// MapSection.tsx
import { Title } from '@/modules/common/components/Text';
import DashboardSection from '@/modules/dashboard/components/DashboardSection';
import ToggleButton from '@/modules/temperatures/components/MapButton';
import { Thermometer, ThermometerSnowflake, ThermometerSun } from 'lucide-react';
import { useCallback, useState } from 'react';
import type { ProvinceStats } from '../types/province-stats.types';
import CubaMap from './CubaMap';

type Mode = 'average' | 'warm' | 'cold';

const BUTTON_CONFIG = [
  { mode: 'average' as const, label: 'Promedio', Icon: Thermometer },
  { mode: 'warm' as const, label: 'Máximas', Icon: ThermometerSun },
  { mode: 'cold' as const, label: 'Mínimas', Icon: ThermometerSnowflake },
];

export default function MapSection() {
  const [selectedMode, setSelectedMode] = useState<Mode>('average');
  const [selectedProvince, setSelectedProvince] = useState<ProvinceStats | null>(null);

  const handleModeClick = useCallback((mode: Mode) => {
    setSelectedMode(mode);
    // Reset provincia seleccionada al cambiar modo, si lo deseas:
    // setSelectedProvince(null);
  }, []);

  const handleProvinceSelect = useCallback((stats: ProvinceStats) => {
    setSelectedProvince(stats);
  }, []);

  return (
    <>
      <DashboardSection className="lg:col-start-1 lg:col-end-3 lg:row-start-1 lg:row-end-3">
        <div className="flex flex-col w-full h-full relative">
          <Title title="Mapa Térmico" />
          <CubaMap selectedMode={selectedMode} onProvinceSelect={handleProvinceSelect} />

          <div className="flex flex-col w-min mt-4 absolute right-0 -top-4">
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
      </DashboardSection>

      <DashboardSection delay={0.5} className="container glass c-shadow-lg col-start-1 col-end-3">
        {selectedProvince ? (
          <div className="p-4 space-y-2">
            <h3 className="text-lg font-semibold">{selectedProvince.province}</h3>
            <p>Temperatura promedio: {selectedProvince.average_temperature.toFixed(1)}°</p>
            <p>Temperatura máxima: {selectedProvince.max_temperature.toFixed(1)}°</p>
            <p>Temperatura mínima: {selectedProvince.min_temperature.toFixed(1)}°</p>
          </div>
        ) : (
          <p className="text-center text-gray-500">Selecciona una provincia en el mapa</p>
        )}
      </DashboardSection>
    </>
  );
}

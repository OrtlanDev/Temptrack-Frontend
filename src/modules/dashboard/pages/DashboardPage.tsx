import TemperatureSection from "@/modules/temperatures/components/TemperatureSection";
import { Toaster } from "sonner";
import CubaMap from "../../maps/CubaMap";

function AnalyticsPage() {
    return (
        <>
            <div className="flex items-end h-screen w-screen">
                <div className="grid grid-cols-3 grid-rows-2 gap-4 w-full mb-4 h-[calc(100%-92px)]">
                    <div className="col-start-1 col-end-3">
                        <CubaMap />
                    </div>
                    <TemperatureSection className="flex flex-col col-start-3 col-end-4 row-start-1 row-end-3" />

                    <div className="grid grid-cols-2 grid-rows-2 gap-4">
                        <div className="container glass c-shadow-md col-start-1 col-end-3"></div>
                        <div className="container glass c-shadow-md"></div>
                        <div className="container glass c-shadow-md"></div>
                    </div>
                    <div className="container glass c-shadow-md"></div>
                </div>
            </div>
            <Toaster position="bottom-right" className="z-20" />
        </>
    );
}

export default AnalyticsPage;

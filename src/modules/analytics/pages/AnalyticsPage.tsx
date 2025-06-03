import TemperaturesSection from "@/modules/temperatures/components/TemperaturesSection";
import CubaMap from "../maps/CubaMap";

function AnalyticsPage() {
    return (
        <div className="flex items-end h-full w-full">
            <div className="grid grid-cols-3 grid-rows-2 gap-4 w-full h-[calc(100%-92px)] mb-4">
                <div className="col-start-1 col-end-3">
                    <CubaMap />
                </div>
                <div className="container glass c-shadow-md col-start-3 col-end-4 row-start-1 row-end-3 max-h-[calc(100%-92px)]  overflow-hidden">
                    <TemperaturesSection />
                </div>
                <div className="grid grid-cols-2 grid-rows-2 gap-4">
                    <div className="container glass c-shadow-md"></div>
                    <div className="container glass c-shadow-md"></div>
                    <div className="container glass c-shadow-md"></div>
                    <div className="container glass c-shadow-md"></div>
                </div>
                <div className="container glass c-shadow-md"></div>
            </div>
        </div>
    );
}

export default AnalyticsPage;

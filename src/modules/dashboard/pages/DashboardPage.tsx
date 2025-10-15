import MapSection from "@/modules/temperatures/components/MapSection";
import TemperatureSection from "@/modules/temperatures/components/TemperatureSection";
import DashboardSection from "../components/DashboardSection";

function AnalyticsPage() {
    return (
        <div className="flex items-end h-screen ">
            <div className="grid lg:grid-cols-3 lg:grid-rows-3 gap-4 w-full mb-4 h-[calc(100%-2rem)]">
                <MapSection />

                <DashboardSection
                    delay={0.4}
                    className="flex flex-col lg:col-start-3 lg:col-end-4 lg:row-start-1 row-end-4"
                >
                    <TemperatureSection />
                </DashboardSection>

                {/* <DashboardSection delay={0.5} className="container glass c-shadow-lg col-start-1 col-end-3">
                    <div>hhh</div>
                </DashboardSection> */}
            </div>
        </div>
    );
}

export default AnalyticsPage;

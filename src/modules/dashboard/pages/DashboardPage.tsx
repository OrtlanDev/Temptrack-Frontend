import MapSection from "@/modules/temperatures/components/MapSection";
import TemperatureSection from "@/modules/temperatures/components/TemperatureSection";
import DashboardSection from "../components/DashboardSection";

function AnalyticsPage() {
    return (
        <div className="flex items-end h-screen w-screen">
            <div className="grid grid-cols-3 grid-rows-3 gap-4 w-full mb-4 h-[calc(100%-2rem)]">
                <DashboardSection className="col-start-1 col-end-3 row-start-1 row-end-3">
                    <MapSection />
                </DashboardSection>

                <DashboardSection delay={0.4} className="flex flex-col col-start-3 col-end-4 row-start-1 row-end-4">
                    <TemperatureSection />
                </DashboardSection>

                <div className="grid grid-cols-2 grid-rows-2 gap-4">
                    <DashboardSection delay={0.45} className="container glass c-shadow-md col-start-1 col-end-3">
                        h
                    </DashboardSection>
                    <DashboardSection delay={0.5} className="container glass c-shadow-md">
                        h
                    </DashboardSection>
                    <DashboardSection delay={0.55} className="container glass c-shadow-md">
                        h
                    </DashboardSection>
                </div>
                <DashboardSection delay={0.6} className="container glass c-shadow-md">
                    <div>hhh</div>
                </DashboardSection>
            </div>
        </div>
    );
}

export default AnalyticsPage;

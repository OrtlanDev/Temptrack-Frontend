import { Title } from "@/components/Text";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import TemperaturesForm from "./TemperaturesForm";
import TemperatureTable from "./TemperaturesTable";

export default function TemperaturesSection() {
    return (
        <div className="flex flex-col h-[100%]!">
            <div>
                <SectionHeader />
            </div>
            <div className="flex-1 overflow-y-auto overflow-x-hidden">
                <TemperatureTable />
            </div>
        </div>
    );
}

const SectionHeader = () => (
    <div className="flex flex-col mb-4">
        <div className="flex-between mb-2">
            <Title title="Registro de Temperaturas" />
            <Button className="rounded-full min-w-16">
                <Plus />
            </Button>
        </div>
        <TemperaturesForm />
        <div className="mt-6 border-dashed border-1 border-muted-foreground" />
    </div>
);

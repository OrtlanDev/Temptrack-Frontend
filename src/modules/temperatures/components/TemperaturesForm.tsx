import { DatePicker } from "@/components/DatePicker";
import { InputContainer } from "@/components/Form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import React, { useState } from "react";

export default function TemperaturesForm() {
    const [value, setValue] = useState<string>("");
    const [location, setLocation] = useState<string>("La Habana");
    const [date, setDate] = React.useState<Date | undefined>(new Date());

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Aquí puedes hacer la validación y enviar la data al backend
        const payload = {
            value: parseFloat(value),
            location,
            timestamp: new Date().toISOString(),
        };

        console.log("Registro de temperatura:", payload);
        // temperatureService.createTemperature(payload) <-- ejemplo
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 ">
            <div className="grid grid-cols-2 gap-6">
                <InputContainer id="TemperatureValue" label="Temperatura (°C)">
                    <Input
                        id="TemperatureValue"
                        type="number"
                        step="0.1"
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        placeholder="Ej. 36.5"
                        required
                        className="input"
                    />
                </InputContainer>
                <InputContainer id="TimestampValue" label="Fecha y hora">
                    <DatePicker />
                </InputContainer>
            </div>
            <InputContainer id="TemperatureProvince" label="Provincia">
                <ProvinceSelector value={location} onChange={setLocation} />
            </InputContainer>

            <Button type="submit" className="w-full rounded-full">
                Registrar
            </Button>
        </form>
    );
}

type ProvinceSelectorProps = {
    value: string;
    onChange: (value: string) => void;
};

const ProvinceSelector = ({ value, onChange }: ProvinceSelectorProps) => {
    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger id="province" className="w-full">
                <SelectValue placeholder="Selecciona una provincia" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    {[
                        "Pinar del Río",
                        "Artemisa",
                        "La Habana",
                        "Mayabeque",
                        "Matanzas",
                        "Cienfuegos",
                        "Villa Clara",
                        "Sancti Spíritus",
                        "Ciego de Ávila",
                        "Camagüey",
                        "Las Tunas",
                        "Holguín",
                        "Granma",
                        "Santiago de Cuba",
                        "Guantánamo",
                    ].map((prov) => (
                        <SelectItem key={prov} value={prov}>
                            {prov}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    );
};

import { DatePicker } from "@/components/DatePicker";
import { InputContainer } from "@/components/Form";
import { TimePicker } from "@/components/timepicker/TimePicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, MapPin, Thermometer } from "lucide-react";
import React, { useState } from "react";
import { useTemperatureStore } from "../store/temperatures-store";
import type { Temperature } from "../types/temperatures.types";

type ProvinceSelectorProps = {
    value: string;
    onChange: (value: string) => void;
};

export default function TemperaturesForm() {
    const MIN_TEMPERATURE = -20;
    const MAX_TEMPERATURE = 50;
    const [value, setValue] = useState<string>("");
    const [location, setLocation] = useState<string>("La Habana");
    const [dateTime, setDateTime] = useState<Date>(new Date());
    const initialDateRef = React.useRef<Date>(new Date());
    const temperatureInputRef = React.useRef<HTMLInputElement>(null);

    const addTemperature = useTemperatureStore((state) => state.addTemperature);
    const isLoading = useTemperatureStore((state) => state.isLoading);
    const error = useTemperatureStore((state) => state.error);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const parsedValue = parseFloat(value);

        if (isNaN(parsedValue) || parsedValue < MIN_TEMPERATURE || parsedValue > MAX_TEMPERATURE) {
            temperatureInputRef.current?.focus();
            return;
        }

        const payload: Omit<Temperature, "id"> = {
            value: parseFloat(value),
            location,
            timestamp: dateTime.toISOString(),
        };

        await addTemperature(payload);

        setValue("");
        if (dateTime.getTime() === initialDateRef.current.getTime()) {
            setDateTime(new Date());
            initialDateRef.current = new Date();
        }
        temperatureInputRef.current?.focus();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 mt-2">
            <div className="grid grid-cols-2 gap-6">
                <InputContainer id="TemperatureValue" label="Temperatura (°C)" icon={Thermometer}>
                    <Input
                        id="TemperatureValue"
                        type="number"
                        ref={temperatureInputRef}
                        step="0.1"
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        placeholder="Ej. 25"
                        required
                        className="input"
                        autoFocus
                        min={-10}
                        max={50}
                    />
                </InputContainer>
                <InputContainer id="TemperatureProvince" label="Provincia" icon={MapPin}>
                    <ProvinceSelector value={location} onChange={setLocation} />
                </InputContainer>
            </div>
            <div className="grid grid-cols-2 gap-6">
                <InputContainer id="DateValue" label="Fecha" icon={Calendar}>
                    <DatePicker value={dateTime} onChange={(d) => d && setDateTime(d)} />
                </InputContainer>

                <InputContainer id="TemperatureTime" label="Hora (hh:mm:ss)" icon={Clock}>
                    <TimePicker date={dateTime} setDate={(d) => d && setDateTime(d)} />
                </InputContainer>
            </div>

            {error && <p className="text-red-600">{error}</p>}

            <Button type="submit" className="w-full rounded-full" disabled={isLoading}>
                {isLoading ? "Guardando..." : "Registrar"}
            </Button>
        </form>
    );
}

const ProvinceSelector = ({ value, onChange }: ProvinceSelectorProps) => {
    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger id="province" className="w-full selection-input">
                <SelectValue placeholder="Selecciona una provincia" />
            </SelectTrigger>
            <SelectContent className="glass-2">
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
                        <SelectItem key={prov} value={prov} className="select-item list-item">
                            {prov}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    );
};

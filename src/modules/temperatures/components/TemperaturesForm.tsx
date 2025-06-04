import { DatePicker } from "@/components/DatePicker";
import { InputContainer } from "@/components/Form";
import { TimePicker } from "@/components/timepicker/TimePicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, MapPin, Thermometer } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import type { Temperature } from "../types/temperatures.types";

type TemperaturesFormProps = {
    initialData?: Temperature | null;
    onSave: (payload: Temperature | Omit<Temperature, "id">) => Promise<void>;
};

export default function TemperaturesForm({ initialData = null, onSave }: TemperaturesFormProps) {
    const MIN_TEMPERATURE = -20;
    const MAX_TEMPERATURE = 50;

    // Si viene initialData, precargar valores; si no, valores por defecto
    const [value, setValue] = useState<string>(initialData ? initialData.value.toString() : "");
    const [location, setLocation] = useState<string>(initialData ? initialData.location : "La Habana");
    const [dateTime, setDateTime] = useState<Date>(initialData ? new Date(initialData.timestamp) : new Date());
    const initialDateRef = useRef<Date>(initialData ? new Date(initialData.timestamp) : new Date());
    const temperatureInputRef = useRef<HTMLInputElement>(null);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);

    // Cada vez que cambie initialData (selección de fila), actualizar los estados
    useEffect(() => {
        if (initialData) {
            setValue(initialData.value.toString());
            setLocation(initialData.location);
            setDateTime(new Date(initialData.timestamp));
            initialDateRef.current = new Date(initialData.timestamp);
        } else {
            // Si pasa a modo “nuevo”, limpiar campos
            setValue("");
            setLocation("La Habana");
            setDateTime(new Date());
            initialDateRef.current = new Date();
        }
    }, [initialData]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLocalError(null);

        const parsedValue = parseFloat(value);
        if (isNaN(parsedValue) || parsedValue < MIN_TEMPERATURE || parsedValue > MAX_TEMPERATURE) {
            setLocalError("Valor de temperatura fuera de rango");
            temperatureInputRef.current?.focus();
            return;
        }

        // Construir payload
        if (initialData && initialData.id) {
            // Modo editar
            const payload: Temperature = {
                id: initialData.id,
                value: parsedValue,
                location,
                timestamp: dateTime.toISOString(),
            };
            setIsSubmitting(true);
            await onSave(payload);
            setIsSubmitting(false);
        } else {
            // Modo nuevo
            const payload: Omit<Temperature, "id"> = {
                value: parsedValue,
                location,
                timestamp: dateTime.toISOString(),
            };
            setIsSubmitting(true);
            await onSave(payload);
            setIsSubmitting(false);
        }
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
                        min={MIN_TEMPERATURE}
                        max={MAX_TEMPERATURE}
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

            {localError && <p className="text-red-600">{localError}</p>}

            <Button type="submit" className="w-full rounded-full" disabled={isSubmitting}>
                {isSubmitting
                    ? initialData
                        ? "Actualizando..."
                        : "Guardando..."
                    : initialData
                    ? "Actualizar"
                    : "Registrar"}
            </Button>
        </form>
    );
}

const ProvinceSelector = ({ value, onChange }: { value: string; onChange: (value: string) => void }) => {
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

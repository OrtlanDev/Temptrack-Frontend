import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Pressable from "@/modules/common/animations/PressableAnimation";
import { DatePicker } from "@/modules/common/components/DatePicker";
import { InputContainer } from "@/modules/common/components/Form";
import { TimePicker } from "@/modules/common/components/timepicker/TimePicker";
import { Calendar, CircleXIcon, Clock, MapPin, Pencil, Plus, Thermometer, Trash2 } from "lucide-react";
import { PROVINCES } from "../constants/temperature.constants";
import type { Temperature } from "../types/temperature.types";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { TemperatureSchema, type TemperatureFormValues } from "../schemas/temperature.schema";

type TemperaturesFormProps = {
    initialData?: Temperature | null;
    onSave: (payload: Temperature | Omit<Temperature, "id">) => Promise<void>;
    onDelete: (id: number) => Promise<void>;
};
export default function TemperatureForm({ initialData = null, onSave, onDelete }: TemperaturesFormProps) {
    const initialDateRef = useRef<Date>(initialData ? new Date(initialData.timestamp) : new Date());
    const valueInputRef = useRef<HTMLInputElement>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isSubmitting },
        setValue,
    } = useForm<TemperatureFormValues>({
        resolver: zodResolver(TemperatureSchema),
        defaultValues: {
            value: initialData?.value ?? undefined,
            location: initialData?.location ?? "La Habana",
            timestamp: initialData?.timestamp ?? new Date().toISOString(),
        },
        mode: "onChange",
    });

    // update status when initialData change
    useEffect(() => {
        if (initialData) {
            // edition mode
            setValue("value", initialData.value);
            setValue("location", initialData.location);
            setValue("timestamp", initialData.timestamp);
            initialDateRef.current = new Date(initialData.timestamp);
            valueInputRef.current?.select();
        } else {
            // creation mode
            setValue("value", NaN);
            setValue("location", "La Habana");
            setValue("timestamp", new Date().toISOString());
            initialDateRef.current = new Date();
        }
    }, [initialData, setValue]);

    const onSubmit = async (data: TemperatureFormValues) => {
        const payload = initialData?.id ? { ...data, id: initialData.id } : data;
        if (!initialData?.id) {
            setValue("value", NaN);
            setValue("timestamp", new Date().toISOString());
        }
        valueInputRef.current?.focus();
        await onSave(payload);
    };

    const handleDelete = async () => {
        if (initialData?.id && onDelete) {
            setIsDeleting(true);
            try {
                await onDelete(initialData.id);
            } finally {
                setIsDeleting(false);
            }
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-2">
            <div className="flex flex-col gap-12">
                <div className="grid grid-cols-2 gap-6">
                    <InputContainer id="TemperatureValue" label="Temperatura (°C)" icon={Thermometer}>
                        <Input
                            id="TemperatureValue"
                            type="number"
                            step="0.1"
                            placeholder="Ej. 25"
                            className="input"
                            autoFocus
                            min={-50}
                            max={60}
                            {...register("value", { valueAsNumber: true })}
                            ref={(e) => {
                                register("value", { valueAsNumber: true }).ref(e);
                                valueInputRef.current = e;
                            }}
                        />
                        {errors.value && (
                            <div className="flex-center gap-2 absolute top-16 text-destructive">
                                <CircleXIcon className="min-w-4! min-h-4! max-w-4! max-h-4!" />
                                <p className="text-xs ">{errors.value.message}</p>
                            </div>
                        )}
                    </InputContainer>
                    <InputContainer id="TemperatureProvince" label="Provincia" icon={MapPin}>
                        <Controller
                            name="location"
                            control={control}
                            render={({ field }) => <ProvinceSelector value={field.value} onChange={field.onChange} />}
                        />
                        {errors.location && (
                            <p className="text-destructive text-xs absolute">{errors.location.message}</p>
                        )}
                    </InputContainer>
                </div>
                <div className="grid grid-cols-2 gap-6">
                    <InputContainer id="DateValue" label="Fecha" icon={Calendar}>
                        <Controller
                            name="timestamp"
                            control={control}
                            render={({ field }) => (
                                <DatePicker
                                    value={field.value ? new Date(field.value) : new Date()}
                                    onChange={(date) => {
                                        if (date) {
                                            // Mantener la hora si ya existe
                                            const current = field.value ? new Date(field.value) : new Date();
                                            date.setHours(
                                                current.getHours(),
                                                current.getMinutes(),
                                                current.getSeconds()
                                            );
                                            field.onChange(date.toISOString());
                                        }
                                    }}
                                />
                            )}
                        />
                        {errors.timestamp && <p className="text-red-600 text-sm">{errors.timestamp.message}</p>}
                    </InputContainer>
                    <InputContainer id="TemperatureTime" label="Hora (hh:mm:ss)" icon={Clock}>
                        <Controller
                            name="timestamp"
                            control={control}
                            render={({ field }) => (
                                <TimePicker
                                    date={field.value ? new Date(field.value) : new Date()}
                                    setDate={(date) => {
                                        if (date) {
                                            // Mantener la fecha si ya existe
                                            const current = field.value ? new Date(field.value) : new Date();
                                            date.setFullYear(
                                                current.getFullYear(),
                                                current.getMonth(),
                                                current.getDate()
                                            );
                                            field.onChange(date.toISOString());
                                        }
                                    }}
                                />
                            )}
                        />
                    </InputContainer>
                </div>
            </div>
            <div className="flex gap-6">
                {initialData && (
                    <Pressable className="w-full" scale={0.98}>
                        <Button
                            type="button"
                            className="w-full btn-destructive rounded-full"
                            disabled={isDeleting}
                            onClick={handleDelete}
                        >
                            {isDeleting ? (
                                <div className="flex-center gap-2">
                                    <div className="loader-light"></div>
                                    Eliminando...
                                </div>
                            ) : (
                                <div className="flex-center gap-2">
                                    <Trash2 /> Eliminar
                                </div>
                            )}
                        </Button>
                    </Pressable>
                )}
                <Pressable className="w-full" scale={0.98}>
                    <Button type="submit" className="w-full rounded-full" disabled={isSubmitting}>
                        {isSubmitting ? (
                            <div className="flex-center gap-2">
                                <div className="loader-light"></div>
                                {initialData ? "Actualizando" : "Registrando"}
                            </div>
                        ) : initialData ? (
                            <div className="flex-center gap-2">
                                <Pencil /> Editar
                            </div>
                        ) : (
                            <div className="flex-center gap-2">
                                <Plus />
                                Registrar
                            </div>
                        )}
                    </Button>
                </Pressable>
            </div>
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
                    {PROVINCES.map((prov) => (
                        <SelectItem key={prov} value={prov} className="select-item list-item">
                            {prov}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    );
};

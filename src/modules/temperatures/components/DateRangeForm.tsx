import { Button } from "@/components/ui/button";
import Pressable from "@/modules/common/animations/PressableAnimation";
import { DatePicker } from "@/modules/common/components/DatePicker";
import { InputContainer } from "@/modules/common/components/Form";
import { Calendar } from "lucide-react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { DateRangeSchema, type DateRangeFormValues } from "../schemas/date-range.schema";

type DateRange = {
    startDate: string;
    endDate: string;
};

type DateRangeFormProps = {
    initialData?: DateRange | null;
    onSave: (payload: DateRange) => Promise<void>;
    // opcional: si quieres botón de borrar
    onDelete?: () => Promise<void>;
};

export default function DateRangeForm({ initialData = null, onSave, onDelete }: DateRangeFormProps) {
    const [isDeleting, setIsDeleting] = useState(false);

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
        setValue,
    } = useForm<DateRangeFormValues>({
        resolver: zodResolver(DateRangeSchema),
        defaultValues: {
            startDate: initialData?.startDate ?? "",
            endDate: initialData?.endDate ?? "",
        },
        mode: "onChange",
    });

    // Ref para enfocar en algún campo si se desea
    const startDateRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        if (initialData) {
            // Modo edición: cargar valores iniciales
            setValue("startDate", initialData.startDate);
            setValue("endDate", initialData.endDate);
            // enfocar en inicio si se desea
            startDateRef.current?.focus();
        } else {
            // Modo creación: valores vacíos o por defecto
            setValue("startDate", "");
            setValue("endDate", "");
        }
    }, [initialData, setValue]);

    const formatDateToYYYYMMDD = (date: Date) => {
        // Convierte Date a string "YYYY-MM-DD"
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    };

    const onSubmit = async (data: DateRangeFormValues) => {
        // data.startDate y data.endDate ya validados en formato "YYYY-MM-DD"
        await onSave({
            startDate: data.startDate,
            endDate: data.endDate,
        });
    };

    const handleDelete = async () => {
        if (onDelete) {
            setIsDeleting(true);
            try {
                await onDelete();
            } finally {
                setIsDeleting(false);
            }
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-2">
            <div className="flex flex-col gap-12">
                <div className="grid grid-cols-2 gap-6">
                    <InputContainer
                        id="StartDate"
                        label="Fecha inicio"
                        icon={Calendar}
                        error={errors.startDate}
                        errorMessage={errors.startDate && errors.startDate.message}
                    >
                        <Controller
                            name="startDate"
                            control={control}
                            render={({ field }) => {
                                // Para DatePicker esperamos un Date o null
                                const valueDate = field.value ? new Date(`${field.value}T00:00:00`) : null;
                                return (
                                    <DatePicker
                                        ref={(el: any) => {
                                            // Si tu DatePicker expone ref a <input>, adaptarlo; aquí solo para ejemplo
                                            if (el && el.inputRef) {
                                                startDateRef.current = el.inputRef;
                                            }
                                        }}
                                        value={valueDate}
                                        onChange={(date) => {
                                            if (date) {
                                                const formatted = formatDateToYYYYMMDD(date);
                                                field.onChange(formatted);
                                            } else {
                                                field.onChange("");
                                            }
                                        }}
                                    />
                                );
                            }}
                        />
                    </InputContainer>
                    <InputContainer
                        id="EndDate"
                        label="Fecha fin"
                        icon={Calendar}
                        error={errors.endDate}
                        errorMessage={errors.endDate && errors.endDate.message}
                    >
                        <Controller
                            name="endDate"
                            control={control}
                            render={({ field }) => {
                                const valueDate = field.value ? new Date(`${field.value}T00:00:00`) : null;
                                return (
                                    <DatePicker
                                        value={valueDate}
                                        onChange={(date) => {
                                            if (date) {
                                                const formatted = formatDateToYYYYMMDD(date);
                                                field.onChange(formatted);
                                            } else {
                                                field.onChange("");
                                            }
                                        }}
                                    />
                                );
                            }}
                        />
                    </InputContainer>
                </div>
            </div>
            <div className="flex gap-6">
                {initialData && onDelete && (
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
                                <div className="flex-center gap-2">Eliminar</div>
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
                            <div className="flex-center gap-2">Editar</div>
                        ) : (
                            <div className="flex-center gap-2">Registrar</div>
                        )}
                    </Button>
                </Pressable>
            </div>
        </form>
    );
}

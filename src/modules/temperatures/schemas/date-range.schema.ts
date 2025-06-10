import { z } from "zod";

// Expresión regular para validar el formato YYYY-MM-DD
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

// Validador para una fecha en formato YYYY-MM-DD
const SimpleDateSchema = z
    .string({
        required_error: "La fecha es obligatoria",
        invalid_type_error: "La fecha debe ser una cadena en formato YYYY-MM-DD",
    })
    .refine((val) => DATE_REGEX.test(val), {
        message: "Formato de fecha inválido. Usa YYYY-MM-DD",
    })
    .refine(
        (val) => {
            const date = new Date(val);
            return !isNaN(date.getTime());
        },
        {
            message: "La fecha no es válida",
        }
    );

export const DateRangeSchema = z
    .object({
        startDate: SimpleDateSchema,
        endDate: SimpleDateSchema,
    })
    .refine(
        ({ startDate, endDate }) => {
            // Comparamos como fechas numéricas
            return new Date(startDate).getTime() <= new Date(endDate).getTime();
        },
        {
            message: "La fecha de inicio debe ser anterior o igual a la fecha de fin",
            path: ["endDate"],
        }
    );

export type DateRangeFormValues = z.infer<typeof DateRangeSchema>;

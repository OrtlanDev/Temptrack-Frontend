import { z } from "zod";
import { PROVINCES } from "../constants/temperature.constants";

export const TemperatureSchema = z.object({
    value: z
        .number({
            required_error: "La temperatura es obligatoria",
            invalid_type_error: "La temperatura debe ser un número",
        })
        .min(-20, { message: "La temperatura no puede ser menor a -20°C" })
        .max(50, { message: "La temperatura no puede ser mayor a 50°C" }),
    location: z.enum(PROVINCES as [string, ...string[]], {
        invalid_type_error: "Provincia inválida",
        required_error: "La provincia es obligatoria",
    }),
    timestamp: z
        .string({
            required_error: "La fecha y hora son obligatorias",
        })
        .datetime({ message: "Formato de fecha y hora inválido" }),
});

export type TemperatureFormValues = z.infer<typeof TemperatureSchema>;

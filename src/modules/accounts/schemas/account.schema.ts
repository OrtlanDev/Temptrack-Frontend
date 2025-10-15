import { z } from "zod";

export const AccountSchema = z.object({
    username: z.string().min(1, { message: "El nombre de usuario es requerido" }),
    password: z.string().min(8, { message: "La contraseña debe tener al menos 8 caracteres" }),
});

export type AccountFormValues = z.infer<typeof AccountSchema>;

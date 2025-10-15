import { z } from "zod";

export const ChangePasswordSchema = z.object({
    oldPassword: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
    newPassword: z.string().min(8, "La nueva contraseña debe tener al menos 8 caracteres"),
});

export type ChangePasswordFormValues = z.infer<typeof ChangePasswordSchema>;

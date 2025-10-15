import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Pressable from "@/modules/common/animations/PressableAnimation";
import { InputContainer } from "@/modules/common/components/Form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SquareAsterisk } from "lucide-react";
import { useForm } from "react-hook-form";
import { ChangePasswordSchema, type ChangePasswordFormValues } from "../schemas/change-password.schema";

type ChangePasswordFormProps = {
    onChangePassword: (data: ChangePasswordFormValues) => Promise<void>;
};

export default function ChangePasswordForm({ onChangePassword }: ChangePasswordFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ChangePasswordFormValues>({
        resolver: zodResolver(ChangePasswordSchema),
        defaultValues: {
            oldPassword: "",
            newPassword: "",
        },
        mode: "onChange",
    });

    const onSubmit = async (data: ChangePasswordFormValues) => {
        await onChangePassword(data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-12 w-full">
            <InputContainer
                id="oldPassword"
                label="Contraseña actual"
                error={errors.oldPassword}
                errorMessage={errors.oldPassword && errors.oldPassword.message}
                icon={SquareAsterisk}
            >
                <Input
                    id="oldPassword"
                    type="password"
                    placeholder="Introdusca su contraseña actual"
                    className="input"
                    autoFocus
                    {...register("oldPassword")}
                />
            </InputContainer>

            <InputContainer
                id="newPassword"
                label="Nueva contraseña"
                error={errors.newPassword}
                errorMessage={errors.newPassword && errors.newPassword.message}
                icon={SquareAsterisk}
            >
                <Input
                    id="newPassword"
                    type="password"
                    placeholder="Introdusca su nueva contraseña"
                    className="input"
                    {...register("newPassword")}
                />
            </InputContainer>

            <Pressable scale={0.98} className="w-full">
                <Button type="submit" className="w-full rounded-full" disabled={isSubmitting}>
                    <SquareAsterisk />
                    {isSubmitting ? "Cambiando…" : "Cambiar contraseña"}
                </Button>
            </Pressable>
        </form>
    );
}

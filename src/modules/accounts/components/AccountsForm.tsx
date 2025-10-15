// src/components/AccountForm.tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import Pressable from "@/modules/common/animations/PressableAnimation";
import { InputContainer } from "@/modules/common/components/Form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SquareAsterisk, Trash2, UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { AccountSchema, type AccountFormValues } from "../schemas/account.schema";

type AccountFormProps = {
    initialData?: { id: number; username: string } | null;
    onSave: (payload: { username: string; password: string } & Partial<{ id: number }>) => Promise<void>;
    onDelete?: (id: number) => Promise<void>;
};

export default function AccountForm({ initialData = null, onSave, onDelete }: AccountFormProps) {
    const usernameRef = useRef<HTMLInputElement>(null);
    const [isDeleting, setDeleting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<AccountFormValues>({
        resolver: zodResolver(AccountSchema),
        defaultValues: {
            username: initialData?.username ?? "",
            password: "",
        },
        mode: "onChange",
    });

    useEffect(() => {
        reset({
            username: initialData?.username ?? "",
            password: "",
        });
        usernameRef.current?.select();
    }, [initialData, reset]);

    const handleDelete = async () => {
        if (!initialData?.id || !onDelete) return;
        setDeleting(true);
        try {
            await onDelete(initialData.id);
        } finally {
            setDeleting(false);
        }
    };

    const onSubmit = async (data: AccountFormValues) => {
        const payload = initialData?.id ? { id: initialData.id, ...data } : data;
        await onSave(payload);
        reset((vals) => ({ ...vals, password: "" }));
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-12 mt-2">
            <InputContainer
                id="AccountUsername"
                label="Nombre de usuario"
                icon={UserRound}
                error={errors.username}
                errorMessage={errors.username?.message}
            >
                <Input
                    id="AccountUsername"
                    placeholder="Introdusca el nombre del usuario"
                    {...register("username")}
                    className="input"
                    autoFocus
                    ref={(e) => {
                        register("username").ref(e);
                        usernameRef.current = e;
                    }}
                />
            </InputContainer>
            {!initialData?.id && (
                <InputContainer
                    id="AccountPassword"
                    label="Contraseña"
                    icon={SquareAsterisk}
                    error={errors.password}
                    errorMessage={errors.password?.message}
                >
                    <Input
                        id="AccountPassword"
                        type="password"
                        placeholder="Introdusca la contraseña del usuario"
                        {...register("password")}
                        className="input"
                    />
                </InputContainer>
            )}

            <div className={cn("grid  gap-6", initialData?.id ? "grid-cols-2" : "grid-cols-1")}>
                {initialData?.id && onDelete && (
                    <Pressable scale={0.98}>
                        <Button
                            type="button"
                            variant="destructive"
                            disabled={isDeleting}
                            onClick={handleDelete}
                            className="flex btn-destructive w-full rounded-full items-center gap-2"
                        >
                            <Trash2 size={16} />
                            Eliminar
                        </Button>
                    </Pressable>
                )}
                <Pressable scale={0.98}>
                    <Button type="submit" disabled={isSubmitting} className="flex-1 rounded-full w-full">
                        {initialData?.id ? "Actualizar" : "Crear"}
                    </Button>
                </Pressable>
            </div>
        </form>
    );
}

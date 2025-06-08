import { Button } from "@/components/ui/button";
import { Title } from "@/modules/common/components/Text";
import { Plus, SquareAsterisk, UserRound, UserRoundX } from "lucide-react";
import { useState } from "react";
import ChangePasswordForm from "./ChangePasswordForm";

interface IAccountDetailsProps {
    id: number;
    username: string;
    role: string;
}

export default function AccountDetails({ id, username, role }: IAccountDetailsProps) {
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Simula llamada al backend
    async function handleChangePassword(data: { oldPassword: string; newPassword: string }) {
        try {
            setError(null);
            // aquí llamas a tu servicio real, por ejemplo:
            // await authService.changePassword(data.oldPassword, data.newPassword)
            setMessage("Contraseña cambiada con éxito");
        } catch (err: any) {
            setError(err.message ?? "Hubo un error al cambiar la contraseña");
        }
    }

    return (
        <div className="flex-center flex-col gap-12 ">
            <div className="hidden">{id}</div>
            <div className="flex-center w-20 h-20 rounded-full! neumorphic">
                <UserRound size={32} />
            </div>
            <div className="flex-center flex-col gap-2">
                <h2 className="text-6xl font-bold">{username}</h2>
                <p className="text-secondary-foreground text-2xl tracking-widest">{role}</p>
            </div>
            <div className="w-full">
                <div className="flex justify-between">
                    <Title title="Cambio de contraseña" className="mb-6 ml-3 inline-block" />
                    <Button
                        onClick={() => {
                            console.log("cerrar");
                        }}
                        className="btn-destructive rounded-full min-w-16 shadow-sm active:shadow-none transition-colors"
                    >
                        <Plus className="rotate-45" />
                    </Button>
                </div>
                <ChangePasswordForm onChangePassword={handleChangePassword} key={1} />
            </div>
            <div className="grid grid-cols-2 gap-6 mt-4">
                <Button className="px-4! btn-destructive rounded-full">
                    <UserRoundX /> Eliminar Cuenta
                </Button>
                <Button className="px-4! rounded-full ">
                    <SquareAsterisk /> Cambiar Contraseña
                </Button>
            </div>
        </div>
    );
}

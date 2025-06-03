import { FormHeader } from "@/components/Form";
import InputContainer from "@/components/InputContainer";
import { LoadingAnimation } from "@/components/LoadingAnimation";
import { ErrorToaster } from "@/components/Toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/modules/auth/store/auth-store";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import authService from "../services/auth-service";

export function LoginForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const usernameRef = useRef<HTMLInputElement>(null);

    const login = useAuthStore((state) => state.login);
    const error = useAuthStore((state) => state.error);
    const isLoading = useAuthStore((state) => state.isLoading);
    const access = useAuthStore((state) => state.access);

    const navigate = useNavigate();
    const inputErrorClass = error ? "border-b-destructive!" : "";

    useEffect(() => {
        if (access) {
            navigate("/dashboard/analytics");
        }

        const checkFirstStart = async () => {
            try {
                const { isFirstStart } = await authService.isFirstStart();

                if (isFirstStart) {
                    navigate("/auth/register");
                    return;
                }
            } catch (error) {
                console.error("Error checking first start:", error);
            }
        };

        checkFirstStart();
    }, [access, navigate]);

    // toast
    useEffect(() => {
        if (error) {
            toast.custom(() => (
                <ErrorToaster
                    title="Credenciales incorrectas"
                    description="Verifique su nombre de usuario y contraseña e inténtelo de nuevo."
                />
            ));
        }
    }, [error]);

    // request
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await login(username, password);
        } catch {
            if (usernameRef.current) {
                usernameRef.current.focus();
            }
        }
    };

    // status
    const handleInputChange = (setter: (value: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
        if (error) {
            useAuthStore.setState({ error: null });
        }
        setter(e.target.value);
    };
    return (
        <div className="absolute flex justify-center w-full bottom-[8vh] z-10">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-100 container glass c-shadow-lg m-4">
                <FormHeader
                    title="Inicio de Sesión"
                    description="Introdusca sus credenciales para acceder a su cuenta"
                />

                <InputContainer inputId="username" label="Nombre">
                    <Input
                        autoFocus
                        ref={usernameRef}
                        id="username"
                        type="text"
                        placeholder="Ingrese su nombre"
                        value={username}
                        onChange={handleInputChange(setUsername)}
                        required
                        className={cn(inputErrorClass, "input")}
                    />
                </InputContainer>

                <InputContainer inputId="password" label="Contraseña">
                    <Input
                        id="password"
                        type="password"
                        placeholder="Ingrese su contraseña"
                        value={password}
                        onChange={handleInputChange(setPassword)}
                        required
                        className={cn(inputErrorClass, "input")}
                    />
                </InputContainer>

                <Button
                    type="submit"
                    className="w-full bg-blue-950 rounded-full disabled:opacity-75!"
                    disabled={isLoading}
                >
                    {isLoading ? <LoadingAnimation /> : "Iniciar sesión"}
                </Button>
            </form>
        </div>
    );
}

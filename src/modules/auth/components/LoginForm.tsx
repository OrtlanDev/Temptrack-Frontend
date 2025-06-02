import { FormHeader } from "@/components/Form";
import InputContainer from "@/components/InputContainer";
import { LoadingAnimation } from "@/components/LoadingAnimation";
import { ErrorToaster } from "@/components/Toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/modules/auth/store/auth-store";
import { CloudSun } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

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

    // navigation
    useEffect(() => {
        if (access) {
            navigate("/dashboard/analytics");
        }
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

    // error
    const handleInputChange = (setter: (value: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
        if (error) {
            useAuthStore.setState({ error: null });
        }
        setter(e.target.value);
    };
    return (
        <>
            <div className="grid grid-cols-1 h-screen sm:w-screen bg-gradient-to-r from-sky-300 to-yellow-100">
                {/* brand */}
                <div className="flex items-center justify-center">
                    <Brand />
                </div>

                {/* form */}
                <div className="absolute flex justify-center w-full bottom-20 z-10">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-100 container glass c-shadow-lg">
                        <FormHeader title="Inicio de Sesión" description="Introdusca sus credenciales para acceder" />

                        <InputContainer inputId="username" label="Nombre">
                            <Input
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
                <div className="grid grid-rows-[auto_1fr] drop-shadow-2xl drop-shadow-sky-600/50">
                    <Clouds />
                </div>
            </div>
            <Toaster position="top-right" />
        </>
    );
}

const Brand = () => (
    <div className="flex flex-col items-center gap-2">
        <CloudSun className="h-16 w-16 stroke-3 mb-4 text-yellow-300 drop-shadow-sm drop-shadow-yellow-800/50" />
        <h1 className="text-xl lg:text-6xl font-bold">Gestor del Clima</h1>
        <p className="text-center text-sm lg:text-xl text-secondary-foreground">
            Plataforma de gestión de datos <br /> y estudios climatológicos del <span className="">CNMH</span>.
        </p>
    </div>
);

const Clouds = () => (
    <>
        <div className="block md:hidden">
            <img src="/src/assets/clouds-movil.png" alt="clouds" />
        </div>
        <div className="hidden md:block">
            <img src="/src/assets/clouds-desktop.png" alt="clouds" className="z-30" />
        </div>
        <div className="flex items-top justify-center bg-white"></div>
    </>
);

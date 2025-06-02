import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/modules/auth/store/auth-store";
import ThemeButton from "@/modules/themes/components/ThemeButton";
import { XCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export function LoginForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const usernameRef = useRef<HTMLInputElement>(null);

    const login = useAuthStore((state) => state.login);
    const error = useAuthStore((state) => state.error);
    const isLoading = useAuthStore((state) => state.isLoading);
    const access = useAuthStore((state) => state.access);

    const navigate = useNavigate();

    useEffect(() => {
        if (access) {
            navigate("/dashboard/analytics");
        }
    }, [access, navigate]);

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

    const handleInputChange = (setter: (value: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
        if (error) {
            useAuthStore.setState({ error: null });
        }
        setter(e.target.value);
    };

    const inputErrorClass = error ? "border-red-500" : "";

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col items-center gap-2">
                    <a href="#" className="flex flex-col items-center gap-2 font-medium">
                        <div className="flex h-12 w-12 items-center justify-center rounded-md">
                            <img src="/src/assets/logo.png" alt="logo" />
                        </div>
                        <span className="sr-only">Acme Inc.</span>
                    </a>
                    <h1 className="text-xl font-bold">Gestor del Clima</h1>
                    <div className="text-center text-xs text-muted-foreground">
                        Plataforma de gestión de datos <br /> y estudios climatológicos del{" "}
                        <span className="font-bold">CNMH</span>.
                    </div>
                </div>

                <div className="flex flex-col gap-6">
                    <div className="grid gap-2">
                        <Label htmlFor="username">Nombre de usuario</Label>
                        <div className="relative">
                            <Input
                                ref={usernameRef}
                                id="username"
                                type="text"
                                placeholder="Ingrese tu nombre de usuario"
                                value={username}
                                onChange={handleInputChange(setUsername)}
                                required
                                className={cn(inputErrorClass, "pr-10")}
                            />
                            {error && (
                                <XCircle className="absolute right-2 top-1/2 -translate-y-1/2 text-red-500" size={16} />
                            )}
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <div className="flex-between items-center">
                            <Label htmlFor="password">Contraseña</Label>
                        </div>
                        <div className="relative">
                            <Input
                                id="password"
                                type="password"
                                placeholder="Ingrese tu contraseña"
                                value={password}
                                onChange={handleInputChange(setPassword)}
                                required
                                className={cn(inputErrorClass, "pr-10")}
                            />
                            {error && (
                                <XCircle className="absolute right-2 top-1/2 -translate-y-1/2 text-red-500" size={16} />
                            )}
                        </div>
                    </div>

                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? "Cargando…" : "Iniciar sesión"}
                    </Button>
                </div>
            </form>

            {/* Mostrar mensaje de error si lo hay */}
            {error && <p className="mt-2 text-sm text-red-500 text-center">{error}</p>}

            <div className="absolute top-6 right-6">
                <ThemeButton />
            </div>
        </div>
    );
}

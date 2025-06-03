import { Toaster } from "@/components/ui/sonner";
import { Outlet } from "react-router-dom";

export default function AuthLayout() {
    return (
        <>
            <div className="grid grid-cols-1 h-screen sm:w-screen bg-gradient-to-r from-sky-600/60 to-yellow-100">
                <div className="flex items-center justify-center">
                    <Brand />
                </div>

                <Outlet />

                <div className="grid grid-rows-[auto_1fr] drop-shadow-2xl drop-shadow-sky-600/50">
                    <Clouds />
                </div>
            </div>
            <Toaster position="top-right" />
        </>
    );
}

const Brand = () => (
    <div className="flex flex-col  mx-4">
        <div className="rounded-full bg-foreground flex-center absolute top-12 left-[50%] -translate-x-[50%] h-16 w-16 p-3">
            <img src="/src/assets/logo.svg" alt="logo" />
        </div>
        <h1 className="text-[clamp(1.8rem,8vw,5rem)] text-center font-bold">Gestor Climatológico</h1>
        <p className="text-lg md:text-xl text-center text-secondary-foreground max-w-160 m-auto">
            Plataforma para la gestión de datos y estudios climatológicos del{" "}
            <span className="text-foreground">Centro Nacional de Meteorologia de La Habana</span>.
        </p>
    </div>
);

const Clouds = () => (
    <>
        <div className="block md:hidden">
            <img src="/src/assets/clouds-movil.png" alt="clouds" />
        </div>
        <div className="hidden md:block">
            <img src="/src/assets/clouds-desktop.png" alt="clouds" />
        </div>
        <div className="flex items-top justify-center bg-white"></div>
    </>
);

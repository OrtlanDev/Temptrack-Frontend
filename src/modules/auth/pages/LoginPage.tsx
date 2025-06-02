import { Toaster } from "@/components/ui/sonner";
import { CloudSun } from "lucide-react";
import { LoginForm } from "../components/LoginForm";

export default function LoginPage() {
    return (
        <>
            <div className="grid grid-cols-1 h-screen sm:w-screen bg-gradient-to-r from-sky-600/60 to-yellow-100">
                {/* brand */}
                <div className="flex items-center justify-center">
                    <Brand />
                </div>

                <LoginForm />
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
        <CloudSun className="absolute top-10 left-[50%] -translate-x-[50%] h-16 w-16 md:stroke-[2.5px] text-foreground" />
        <h1 className="text-[clamp(2.5rem,6vw,5rem)] text-center font-bold">Gestor del Clima</h1>
        <p className="text-lg md:text-xl text-center text-secondary-foreground">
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

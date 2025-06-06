import { Thermometer, UserRound, UsersRound } from "lucide-react";

export default function NavSection() {
    return (
        <div className="flex-center glass c-shadow-md rounded-lg">
            <div className="flex-center flex-col w-full h-12 gap-2 mb-4 bg-foreground text-white rounded-lg">
                <Thermometer size={20} />
                <span className="text-xs text-nowrap">Temperaturas</span>
            </div>
            <div className="flex-center flex-col w-full h-12 gap-2 mb-4">
                <UserRound size={20} />
                <span className="text-xs text-nowrap">Mi Cuenta</span>
            </div>
            <div className="flex-center flex-col w-full h-12 gap-2 mb-4">
                <UsersRound size={20} />
                <span className="text-xs text-nowrap">Usuarios</span>
            </div>
        </div>
    );
}

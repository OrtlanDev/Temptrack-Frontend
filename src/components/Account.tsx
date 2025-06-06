import { Avatar } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/modules/auth/store/auth-store";
import { LogOut, UserRound } from "lucide-react";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function UserAvatar() {
    const logout = useAuthStore((state) => state.logout);

    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const userString = localStorage.getItem("user");
    const user = userString ? JSON.parse(userString) : { username: "User", role: "None" };

    const handleLogout = () => {
        logout();
        navigate("/auth/login");
    };

    return (
        <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
            <DropdownMenuTrigger asChild>
                <div className="flex-center gap-2 cursor-pointer">
                    <Avatar className="shadow-sm shadow-sky-800/75">
                        <div className="flex-center glass w-full text-sm font-medium rounded-full">
                            {user.username.toString()[0]}
                        </div>
                    </Avatar>
                    {/* <div className="flex flex-col">
                        <span>{user.username}</span>
                        <span className="text-xs text-secondary-foreground -mt-1">{user.role}</span>
                    </div> */}
                </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass c-shadow-lg">
                <DropdownMenuItem asChild className="transition-all duration-150">
                    <div onClick={() => setIsOpen(false)}>
                        <NavLink to="my-account" className="flex items-center gap-2 w-full">
                            <UserRound /> <span>Mi Cuenta</span>
                        </NavLink>
                    </div>
                </DropdownMenuItem>
                <DropdownMenuItem
                    onClick={handleLogout}
                    className="text-destructive focus:text-destructive hover:text-destructive"
                >
                    <LogOut className="h-4 w-4 text-destructive" />
                    <span>Cerrar Sesión</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/modules/auth/store/auth-store";
import { Logo } from "@/modules/common/components/Brand";
import { NavigationMenuLink } from "@radix-ui/react-navigation-menu";
import { LogOut, ThermometerSun, UserRound, UsersRound } from "lucide-react";
import { NavLink } from "react-router-dom";

type NavItemProps = {
    title: string;
    url: string;
    Icon: React.ComponentType<{ size?: number }>;
};

export default function Navbar() {
    const logout = useAuthStore((state) => state.logout);
    const navItems = [
        { title: "Analíticas", Icon: ThermometerSun, url: "analytics" },
        { title: "Usuarios", Icon: UsersRound, url: "users" },
        { title: "Mi Cuenta", Icon: UserRound, url: "my-account" },
    ];

    return (
        <nav className="fixed top flex-between flex-col py-6 w-24 h-full z-50 glass c-shadow-md">
            <div className="scale-75">
                <Logo />
            </div>
            <div className="flex-center flex-col">
                <NavigationMenu>
                    <NavigationMenuList className="flex-center flex-col gap-4">
                        {navItems.map((item) => (
                            <NavLinkItem key={item.url} {...item} />
                        ))}
                        <NavSeparator />
                    </NavigationMenuList>
                </NavigationMenu>
            </div>
            {/* <UserAvatar /> */}
            <div
                className="flex-center neumorphic rounded-full w-16! h-16! scale-75 text-destructive transition-all duration-300 hover:bg-destructive   hover:text-white!"
                onClick={logout}
            >
                <LogOut />
            </div>
        </nav>
    );
}

const NavSeparator = () => <Separator orientation="vertical" className="py-4 px-[.5px] bg-border" />;

const NavLinkItem = ({ title, Icon, url }: NavItemProps) => (
    <NavigationMenuItem className="w-full">
        <NavLink to={url} className="w-full">
            {({ isActive }) => (
                <NavigationMenuLink
                    className={cn(
                        "transition-all rounded-lg p-2 text-xs w-full!",
                        isActive
                            ? " text-foreground font-medium"
                            : "text-secondary-foreground/75 hover:text-foreground/90 transition-all duration-300"
                    )}
                    asChild
                >
                    <div className="flex items-center flex-col gap-2">
                        <Icon size={20} />
                        <span>{title}</span>
                    </div>
                </NavigationMenuLink>
            )}
        </NavLink>
    </NavigationMenuItem>
);

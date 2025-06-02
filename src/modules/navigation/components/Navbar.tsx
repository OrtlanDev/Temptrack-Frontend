import UserAvatar from "@/components/Account";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { NavigationMenuLink } from "@radix-ui/react-navigation-menu";
import { ChartColumn, ThermometerSun, UsersRound } from "lucide-react";
import { NavLink } from "react-router-dom";

type NavItemProps = {
    title: string;
    url: string;
    Icon: React.ComponentType<{ size?: number }>;
};

const NavSeparator = () => <Separator orientation="vertical" className="py-4 px-[.5px] mx-2 bg-border" />;

const NavLinkItem = ({ title, Icon, url }: NavItemProps) => (
    <NavigationMenuItem>
        <NavLink to={url}>
            {({ isActive }) => (
                <NavigationMenuLink
                    className={cn(
                        "button button-md transition-colors px-3 py-1.5 rounded-full font-medium",
                        isActive
                            ? "text-accent-foreground"
                            : "text-muted-foreground hover:text-accent-foreground hover:bg-muted/30 hover:glass hover:shadow-sm shadow-sky-800/10 hover:-translate-0.25 transition-all duration-300"
                    )}
                    asChild
                >
                    <div className="flex items-center gap-2">
                        <Icon size={20} />
                        <span>{title}</span>
                    </div>
                </NavigationMenuLink>
            )}
        </NavLink>
    </NavigationMenuItem>
);

const Logo = () => (
    <div className="flex-center gap-2">
        <img src="/src/assets/logo.png" alt="logo" className="w-9" />
        <span className="text-foreground font-bold tracking-[.15rem]">GESTOR DEL CLIMA</span>
    </div>
);

export default function Navbar() {
    const navItems = [
        { title: "Analíticas", Icon: ChartColumn, url: "analytics" },
        { title: "Temperaturas", Icon: ThermometerSun, url: "temperatures" },
        { title: "Usuarios", Icon: UsersRound, url: "users" },
    ];

    return (
        <nav className="flex-between fixed top w-full h-15 px-40 bg-sidebar shadow-sm shadow-sky-800/10 z-50  glass">
            <Logo />
            <div className="flex-center ">
                <NavigationMenu>
                    <NavigationMenuList className="flex-center gap-2 mr-2">
                        {navItems.map((item) => (
                            <NavLinkItem key={item.url} {...item} />
                        ))}
                        <NavSeparator />
                    </NavigationMenuList>
                </NavigationMenu>
                <UserAvatar />
            </div>
        </nav>
    );
}

export const Logo = () => (
    <div className="rounded-full bg-foreground flex-center h-16 w-16 p-3">
        <img src="/src/assets/logo.svg" alt="logo" />
    </div>
);

export const LogoAndText = () => (
    <div className="flex-center gap-1">
        <div className="scale-60">
            <Logo />
        </div>
        <span className="text-foreground font-bold tracking-[.15rem]">GESTOR CLIMATOLÓGICO</span>
    </div>
);

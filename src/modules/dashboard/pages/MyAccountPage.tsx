import { cn } from "@/lib/utils";
import AccountDetails from "@/modules/accounts/components/AccountDetails";
import DashboardSection from "../components/DashboardSection";
import AccountSection from "./AccountsSection";

function MyAccountPage() {
    const stored = localStorage.getItem("user");

    let username: string | null = null;
    let role: string | null = null;

    if (stored) {
        try {
            const user = JSON.parse(stored) as { username?: string; role?: string };
            username = user.username ?? null;
            role = user.role ?? null;
        } catch (e) {
            console.error("Error al parsear user desde localStorage", e);
        }
    }

    return (
        <div className="flex items-end h-screen w-screen">
            <div className="grid grid-cols-3 gap-6 w-full mb-4 h-[calc(100%-2rem)]">
                <DashboardSection
                    className={cn(
                        "flex-center col-start-1 container glass c-shadow-md",
                        role === "DIRECTOR" ? "col-end-3" : "col-end-4"
                    )}
                >
                    <AccountDetails id={1} username={username ? username : "User"} role={role ? role : "ROLE"} />
                </DashboardSection>
                {role === "DIRECTOR" && (
                    <DashboardSection className="flex-center flex-col container glass c-shadow-md">
                        <AccountSection />
                    </DashboardSection>
                )}
            </div>
        </div>
    );
}

export default MyAccountPage;

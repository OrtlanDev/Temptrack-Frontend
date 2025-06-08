import AccountDetails from "@/modules/account/components/AccountDetails";
import DashboardSection from "../components/DashboardSection";

function MyAccountPage() {
    return (
        <div className="flex items-end h-screen w-screen">
            <div className="grid w-full mb-4 h-[calc(100%-2rem)]">
                <DashboardSection className="flex-center container glass c-shadow-md">
                    <AccountDetails id={1} username="Orlando" role="ADMINISTRADOR" />
                </DashboardSection>
            </div>
        </div>
    );
}

export default MyAccountPage;

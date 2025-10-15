import Navbar from "@/modules/navigation/components/Navbar";
import { Outlet } from "react-router-dom";
import { Toaster } from "sonner";

export default function DashboardLayout() {
    return (
        <>
            <div className="min-h-screen grid grid-cols-1 bg-sky-100 md:fixed">
                <Navbar />
                <main className="flex-center mt-20 mx-2 md:mt-0 md:mr-12 md:ml-36 lg:mr-24 lg:ml-48">
                    <Outlet />
                </main>
            </div>
            <Toaster position="bottom-right" className="z-20" />
        </>
    );
}

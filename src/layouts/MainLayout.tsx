import Navbar from "@/modules/navigation/components/Navbar";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
    return (
        <div className="min-h-screen grid grid-cols-1 bg-sky-100">
            <Navbar />
            <main className="flex mx-40">
                <Outlet />
            </main>
        </div>
    );
}

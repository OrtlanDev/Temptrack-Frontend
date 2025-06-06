import Navbar from "@/modules/navigation/components/Navbar";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
    return (
        <div className="min-h-screen grid grid-cols-1 bg-sky-100 fixed">
            <Navbar />
            <main className="flex mr-24 ml-48">
                <Outlet />
            </main>
        </div>
    );
}

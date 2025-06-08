import AppRoutes from "@/modules/navigation/routes/routes";
import { useEffect } from "react";
import { initAuthStore } from "./modules/auth/store/auth-store";

export default function App() {
    useEffect(() => {
        initAuthStore();
    }, []);

    return <AppRoutes />;
}

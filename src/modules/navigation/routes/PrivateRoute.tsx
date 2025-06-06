import { useAuthStore } from "@/modules/auth/store/auth-store";
import DashboardLayout from "@/modules/dashboard/layouts/DashboardLayout";
import { Navigate } from "react-router-dom";

export default function PrivateRoute() {
    const access = useAuthStore((state) => state.access);
    const isAuthenticated = access;
    return isAuthenticated ? <DashboardLayout /> : <Navigate to="/auth/login" replace />;
}

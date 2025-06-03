import MainLayout from "@/layouts/MainLayout";
import { useAuthStore } from "@/modules/auth/store/auth-store";
import { Navigate } from "react-router-dom";

export default function PrivateRoute() {
    const access = useAuthStore((state) => state.access);
    const isAuthenticated = access;
    return isAuthenticated ? <MainLayout /> : <Navigate to="/auth/login" replace />;
}

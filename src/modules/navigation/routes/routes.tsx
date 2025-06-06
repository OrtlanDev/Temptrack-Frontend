import AuthLayout from "@/modules/auth/layouts/AuthLayout";
import LoginPage from "@/modules/auth/pages/LoginPage";
import RegisterPage from "@/modules/auth/pages/RegisterPage";
import AnalyticsPage from "@/modules/dashboard/pages/AnalyticsPage";
import MyAccountPage from "@/modules/dashboard/pages/MyAccountPage";
import UsersPage from "@/modules/dashboard/pages/UsersPage";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";

export default function AppRoutes() {
    return (
        <BrowserRouter basename="/temptrack">
            <Routes>
                <Route path="/" element={<Navigate to="/auth/login" replace />} />

                <Route path="/auth" element={<AuthLayout />}>
                    <Route path="login" element={<LoginPage />} />
                    <Route path="register" element={<RegisterPage />} />
                </Route>

                <Route path="/dashboard" element={<PrivateRoute />}>
                    <Route path="analytics" element={<AnalyticsPage />} />
                    <Route path="users" element={<UsersPage />} />
                    <Route path="my-account" element={<MyAccountPage />} />
                </Route>

                <Route path="*" element={<Navigate to="/auth/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

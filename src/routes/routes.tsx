import LoginPage from "@/modules/auth/pages/LoginPage";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
// import { PrivateRoute } from '@/components/private-route';
import MainLayout from "@/layouts/MainLayout";
import AnalyticsPage from "../modules/analytics/pages/AnalyticsPage";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<LoginPage />} />{" "}
                <Route path="/dashboard" element={<MainLayout />}>
                    <Route path="analytics" element={<AnalyticsPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

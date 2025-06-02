import LoginPage from "@/modules/auth/pages/LoginPage";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
// import { PrivateRoute } from '@/components/private-route';
import AnalyticsPage from "../modules/analytics/pages/AnalyticsPage";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<LoginPage />} />{" "}
                <Route path="/dashboard/analytics" element={<AnalyticsPage />} />{" "}
                {/* <Route
                        path="/dashboard"
                        element={
                            <PrivateRoute>
                                <MainLayout />
                            </PrivateRoute>
                        }
                    >
                        <Route path="analytics" element={<AnalyticsPage />} />
                        <Route path="temperatures" element={<TemperaturesPage />} />
                        <Route path="users" element={<UsersPage />} />
                        <Route path="my-account" element={<MyAccountPage />} />
                    </Route> */}
            </Routes>
        </BrowserRouter>
    );
}

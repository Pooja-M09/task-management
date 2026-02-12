import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import AdminDashboard from "../pages/AdminDashboard";
import EmployeeDashboard from "../pages/EmployeeDashboard";
import CreateTask from "../pages/CreateTask";
import Reports from "../pages/Reports";
import Employees from "../pages/Employees";
import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />

            <Route
                path="/admin"
                element={
                    <ProtectedRoute role="admin">
                        <AdminDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/employee"
                element={
                    <ProtectedRoute role="employee">
                        <EmployeeDashboard />
                    </ProtectedRoute>
                }
            />

            <Route path="/create-task" element={<CreateTask />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/employees" element={<Employees />} />
        </Routes>
    );
}

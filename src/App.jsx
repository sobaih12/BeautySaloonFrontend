import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import CustomerDashboard from './pages/CustomerDashboard';

const DashboardRouter = () => {
    const { user, loading } = useAuth();

    if (loading) return <div>جار التحميل...</div>;
    if (!user) return <Navigate to="/login" />;

    if (user.role === 'admin') return <AdminDashboard />;
    if (user.role === 'employee') return <EmployeeDashboard />;
    if (user.role === 'customer') return <CustomerDashboard />;

    return <div>دور غير معروف</div>;
};

function App() {
    return (
        <Router>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/" element={<DashboardRouter />} />
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </AuthProvider>
        </Router>
    );
}

export default App;

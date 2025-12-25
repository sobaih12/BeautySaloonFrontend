import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [stats, setStats] = useState({ todayBookings: 0, activeEmployees: 0, employeePerformance: [] });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        // Bookings
        const bRes = await fetch('http://localhost:3000/api/bookings');
        const bData = await bRes.json();
        setBookings(bData.bookings || []);

        // Employees
        const eRes = await fetch('http://localhost:3000/api/users/employees');
        const eData = await eRes.json();
        setEmployees(eData.employees || []);

        // Stats
        try {
            const sRes = await fetch('http://localhost:3000/api/stats/daily');
            const sData = await sRes.json();
            setStats(sData);
        } catch (e) { console.error("Stats error", e); }
    };

    return (
        <div className="container">
            <header className="header">
                <div className="brand">لوحة تحكم <span>{user.name}</span></div>
                <button onClick={logout} className="logout-btn">تسجيل خروج</button>
            </header>

            {/* Insights Section */}
            <div className="dashboard-grid" style={{ marginBottom: '40px' }}>
                <div className="stat-card text-center" style={{ background: 'linear-gradient(135deg, #111, #333)', color: 'white' }}>
                    <h3 style={{ color: '#ddd', fontSize: '1rem' }}>حجوزات اليوم</h3>
                    <p style={{ fontSize: '3rem', fontWeight: 'bold', margin: '10px 0', color: '#D4AF37' }}>{stats.todayBookings}</p>
                </div>
                <div className="stat-card text-center">
                    <h3 style={{ color: '#666', fontSize: '1rem' }}>الموظفات النشطات</h3>
                    <p style={{ fontSize: '3rem', fontWeight: 'bold', margin: '10px 0' }}>{stats.activeEmployees}</p>
                </div>
                <div className="stat-card">
                    <h3 style={{ color: '#666', fontSize: '1rem', textAlign: 'center' }}>أداء الموظفات</h3>
                    <table style={{ width: '100%', marginTop: '10px', boxShadow: 'none', minWidth: 'auto' }}>
                        <tbody>
                            {stats.employeePerformance.map(ep => (
                                <tr key={ep.name}>
                                    <td style={{ border: 'none', padding: '5px' }}>{ep.name}</td>
                                    <td style={{ border: 'none', padding: '5px', fontWeight: 'bold', color: 'var(--primary-color)' }}>{ep.completed_count}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <h3 className="mt-2">سجل الحجوزات</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>العميلة</th>
                            <th>الموظفة</th>
                            <th>الخدمة</th>
                            <th>التاريخ</th>
                            <th>الوقت</th>
                            <th>الحالة</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map(b => (
                            <tr key={b.id}>
                                <td>{b.customer_name}</td>
                                <td>{b.employee_name}</td>
                                <td>{b.service_name}</td>
                                <td>{b.date}</td>
                                <td>{b.time}</td>
                                <td><span className={`status ${b.status}`}>{b.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Modal from '../components/Modal';

const EmployeeDashboard = () => {
    const { user, logout } = useAuth();
    const [bookings, setBookings] = useState([]);

    // Modal State
    const [modal, setModal] = useState({ isOpen: false, title: '', message: '', type: 'info', bookingId: null, newStatus: null });

    useEffect(() => {
        fetchMyBookings();
    }, []);

    const fetchMyBookings = async () => {
        const res = await fetch(`http://localhost:3000/api/bookings?role=employee&userId=${user.id}`);
        const data = await res.json();
        setBookings(data.bookings || []);
    };

    const handleStatusUpdate = (id, newStatus) => {
        const statusText = newStatus === 'completed' ? 'إكمال' : 'إلغاء';
        setModal({
            isOpen: true,
            title: 'تأكيد الإجراء',
            message: `هل أنت متأكدة من ${statusText} هذا الحجز؟`,
            bookingId: id,
            newStatus: newStatus
        });
    };

    const confirmUpdate = async () => {
        if (!modal.bookingId) return;

        try {
            const res = await fetch(`http://localhost:3000/api/bookings/${modal.bookingId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: modal.newStatus })
            });

            if (res.ok) {
                fetchMyBookings();
                setModal({ ...modal, isOpen: false });
            }
        } catch (err) {
            console.error(err);
        }
    };

    const closeModal = () => setModal({ ...modal, isOpen: false });

    return (
        <div className="container">
            <header className="header">
                <div className="brand">لوحة الموظفة: <span>{user.name}</span></div>
                <button onClick={logout} className="logout-btn">تسجيل خروج</button>
            </header>

            <Modal
                isOpen={modal.isOpen}
                title={modal.title}
                message={modal.message}
                onConfirm={confirmUpdate}
                onCancel={closeModal}
            />

            <h3>الحجوزات المسندة إليك</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>العميلة</th>
                            <th>الخدمة</th>
                            <th>التاريخ</th>
                            <th>الوقت</th>
                            <th>الحالة</th>
                            <th>إجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.length === 0 ? (
                            <tr><td colSpan="6" className="text-center">لا توجد حجوزات حالياً</td></tr>
                        ) : (
                            bookings.map(b => (
                                <tr key={b.id}>
                                    <td>{b.customer_name}</td>
                                    <td>{b.service_name}</td>
                                    <td>{b.date}</td>
                                    <td>{b.time}</td>
                                    <td><span className={`status ${b.status}`}>{b.status}</span></td>
                                    <td>
                                        {b.status === 'pending' || b.status === 'confirmed' ? (
                                            <div style={{ display: 'flex', gap: '5px' }}>
                                                <button
                                                    onClick={() => handleStatusUpdate(b.id, 'completed')}
                                                    className="btn"
                                                    style={{ fontSize: '0.8rem', padding: '5px 10px' }}
                                                >
                                                    إكمال
                                                </button>
                                                <button
                                                    onClick={() => handleStatusUpdate(b.id, 'cancelled')}
                                                    className="btn-secondary"
                                                    style={{ fontSize: '0.8rem', padding: '5px 10px', background: '#fff0f0', color: '#d93046', border: '1px solid #ffd1d6' }}
                                                >
                                                    إلغاء
                                                </button>
                                            </div>
                                        ) : '-'}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default EmployeeDashboard;

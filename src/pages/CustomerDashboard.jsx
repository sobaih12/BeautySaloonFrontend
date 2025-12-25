import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import NextAppointmentCard from '../components/NextAppointmentCard';
import Modal from '../components/Modal';

const CustomerDashboard = () => {
    const { user, logout } = useAuth();
    const [services, setServices] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [bookings, setBookings] = useState([]);

    // Form State
    const [selectedService, setSelectedService] = useState('');
    const [selectedEmployee, setSelectedEmployee] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');

    // Modal State
    const [modal, setModal] = useState({ isOpen: false, title: '', message: '' });

    useEffect(() => {
        fetchData();
        fetchMyBookings();
    }, []);

    const fetchData = async () => {
        const sRes = await fetch('http://localhost:3000/api/services');
        const sData = await sRes.json();
        setServices(sData.services || []);

        const eRes = await fetch('http://localhost:3000/api/users/employees');
        const eData = await eRes.json();
        setEmployees(eData.employees || []);
    };

    const fetchMyBookings = async () => {
        const res = await fetch(`http://localhost:3000/api/bookings?role=customer&userId=${user.id}`);
        const data = await res.json();
        setBookings(data.bookings || []);
    };

    const handleBooking = async (e) => {
        e.preventDefault();

        if (!selectedService || !date || !time) {
            setModal({ isOpen: true, title: 'تنبيه', message: 'الرجاء اختيار الخدمة والتاريخ والوقت' });
            return;
        }

        const bookingData = {
            customer_id: user.id,
            service_id: selectedService,
            employee_id: selectedEmployee || "", // Empty sends as Auto-Assign
            date,
            time
        };

        try {
            const res = await fetch('http://localhost:3000/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bookingData)
            });
            const data = await res.json();
            if (res.ok) {
                setModal({ isOpen: true, title: 'تم نجاح الحجز', message: 'تم حجز موعدك بنجاح!' });
                fetchMyBookings();
                // Reset form
                setDate('');
                setTime('');
            } else {
                setModal({ isOpen: true, title: 'فشل الحجز', message: data.error || 'يرجى المحاولة مرة أخرى' });
            }
        } catch (err) {
            setModal({ isOpen: true, title: 'خطأ', message: 'حدث خطأ في الاتصال' });
        }
    };

    const closeModal = () => setModal({ ...modal, isOpen: false });

    return (
        <div className="container">
            <header className="header">
                <div className="brand">مرحباً، <span>{user.name}</span></div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <button className="btn-secondary" style={{ padding: '8px 15px' }}>تعديل الملف</button>
                    <button onClick={logout} className="logout-btn">تسجيل خروج</button>
                </div>
            </header>

            <Modal isOpen={modal.isOpen} title={modal.title} message={modal.message} onConfirm={closeModal} confirmText="حسناً" />

            {/* Next Appointment Feature */}
            <NextAppointmentCard bookings={bookings} />

            <div className="dashboard-grid">
                {/* Booking Form */}
                <div className="card">
                    <h3>حجز موعد جديد</h3>
                    <form onSubmit={handleBooking} className="mt-2">
                        <div className="form-group">
                            <label>الخدمة</label>
                            <select value={selectedService} onChange={e => setSelectedService(e.target.value)}>
                                <option value="">اختر الخدمة</option>
                                {services.map(s => (
                                    <option key={s.id} value={s.id}>{s.name} ({s.price} ر.س - {s.duration} د)</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>الموظفة</label>
                            <select value={selectedEmployee} onChange={e => setSelectedEmployee(e.target.value)}>
                                <option value="">أي موظفة (تلقائي)</option>
                                {employees.map(e => (
                                    <option key={e.id} value={e.id}>{e.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>التاريخ</label>
                            <input type="date" value={date} onChange={e => setDate(e.target.value)} />
                        </div>

                        <div className="form-group">
                            <label>الوقت</label>
                            <input type="time" value={time} onChange={e => setTime(e.target.value)} />
                        </div>

                        <button type="submit" className="btn">تأكيد الحجز</button>
                    </form>
                </div>

                {/* Booking History */}
                <div style={{ width: '100%', overflow: 'hidden' }} className="section-history">
                    <h3>حجوزاتي</h3>
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>الخدمة</th>
                                    <th>الموظفة</th>
                                    <th>التاريخ</th>
                                    <th>الوقت</th>
                                    <th>السعر</th>
                                    <th>الحالة</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.length === 0 ? (
                                    <tr><td colSpan="6" className="text-center">لا توجد حجوزات سابقة</td></tr>
                                ) : (
                                    bookings.map(b => (
                                        <tr key={b.id}>
                                            <td>{b.service_name}</td>
                                            <td>{b.employee_name}</td>
                                            <td>{b.date}</td>
                                            <td>{b.time}</td>
                                            <td>{b.price} ر.س</td>
                                            <td><span className={`status ${b.status}`}>{
                                                b.status === 'pending' ? 'قيد الانتظار' :
                                                    b.status === 'confirmed' ? 'مؤكد' :
                                                        b.status === 'completed' ? 'مكتمل' : 'ملغي'
                                            }</span></td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerDashboard;

import React from 'react';

const NextAppointmentCard = ({ bookings }) => {
    // Filter for future confirmed bookings
    const upcoming = bookings
        .filter(b => b.status === 'confirmed' || b.status === 'pending')
        .sort((a, b) => new Date(a.date + 'T' + a.time) - new Date(b.date + 'T' + b.time))
        .find(b => new Date(b.date + 'T' + b.time) > new Date());

    if (!upcoming) return null;

    return (
        <div className="card" style={{
            background: 'linear-gradient(135deg, var(--primary-color), #E5C359)',
            color: 'white',
            border: 'none',
            marginBottom: '30px'
        }}>
            <h3 style={{ marginTop: 0, color: 'white' }}>موعـدك القـادم ✨</h3>
            <div className="flex-between">
                <div>
                    <h2 style={{ margin: '10px 0', fontSize: '1.5rem' }}>{upcoming.service_name}</h2>
                    <p style={{ margin: 0, opacity: 0.9 }}>مع {upcoming.employee_name}</p>
                </div>
                <div className="text-center" style={{ background: 'rgba(255,255,255,0.2)', padding: '10px 20px', borderRadius: '12px' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{upcoming.time}</div>
                    <div style={{ fontSize: '0.9rem' }}>{upcoming.date}</div>
                </div>
            </div>
        </div>
    );
};

export default NextAppointmentCard;

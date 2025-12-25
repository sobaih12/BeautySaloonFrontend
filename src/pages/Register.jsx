import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Modal from '../components/Modal';

const Register = () => {
    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const [modalOpen, setModalOpen] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const res = await fetch('http://localhost:3000/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, username, password })
            });

            const data = await res.json();

            if (res.ok) {
                setModalOpen(true);
            } else {
                setError(data.error || 'فشل التسجيل');
            }
        } catch (err) {
            setError('خطأ في الاتصال بالخادم');
        }
    };

    const handleSuccessConvert = async () => {
        // Auto login after success
        const loginSuccess = await login(username, password);
        if (loginSuccess) {
            navigate('/');
        }
    };

    return (
        <div className="login-container">
            <Modal
                isOpen={modalOpen}
                title="تم التسجيل بنجاح!"
                message="أهلاً بك في نظام صالون التجميل. سيتم توجيهك الآن."
                onConfirm={handleSuccessConvert}
                confirmText="متابعة"
            />

            <div className="login-card">
                <h2 className="text-center">إنشاء حساب جديد</h2>
                {error && <div className="error-msg">{error}</div>}
                <form onSubmit={handleRegister}>
                    <div className="form-group">
                        <label>الاسم الكامل</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>اسم المستخدم</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>كلمة المرور</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-full">تسجيل</button>

                    <div style={{ marginTop: '15px', textAlign: 'center' }}>
                        <a href="/login" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>لديك حساب؟ سجل الدخول</a>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;

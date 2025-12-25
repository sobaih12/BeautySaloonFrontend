import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const res = await login(username, password);
        if (res.success) {
            navigate('/');
        } else {
            setError(res.error);
        }
    };

    return (
        <div className="auth-container" style={{ flexDirection: 'column' }}>
            <div className="card">
                <h2 className="text-center brand">جمالك <span>صالون</span></h2>
                <h3 className="text-center">تسجيل الدخول</h3>
                {error && <div className="status cancelled text-center" style={{ display: 'block', margin: '10px 0' }}>{error}</div>}

                <form onSubmit={handleSubmit} className="mt-2">
                    <div className="form-group">
                        <label>اسم المستخدم</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="أدخل اسم المستخدم"
                        />
                    </div>
                    <div className="form-group">
                        <label>كلمة المرور</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="أدخل كلمة المرور"
                        />
                    </div>
                    <button type="submit" className="btn">دخول</button>

                    <div className="text-center mt-2">
                        <p>ليس لديك حساب؟ <Link to="/register" style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>إنشاء حساب جديد</Link></p>
                    </div>
                </form>
            </div>

            {/* Credentials Table */}
            <div style={{ marginTop: '30px', maxWidth: '600px', width: '100%', padding: '0 20px' }}>
                <h4 className="text-center">بيانات الدخول (للمعاينة)</h4>
                <div className="table-container">
                    <table className="credentials-table">
                        <thead>
                            <tr>
                                <th>الدور</th>
                                <th>اسم المستخدم</th>
                                <th>كلمة المرور</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>مدير النظام (Admin)</td>
                                <td style={{ direction: 'ltr' }}>admin</td>
                                <td style={{ direction: 'ltr' }}>admin123</td>
                            </tr>
                            <tr>
                                <td>موظفة (Employee)</td>
                                <td style={{ direction: 'ltr' }}>sarah</td>
                                <td style={{ direction: 'ltr' }}>emp123</td>
                            </tr>
                            <tr>
                                <td>عميلة (Customer)</td>
                                <td style={{ direction: 'ltr' }}>amal</td>
                                <td style={{ direction: 'ltr' }}>client123</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Login;

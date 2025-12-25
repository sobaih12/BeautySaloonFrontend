import React from 'react';

const Modal = ({ isOpen, title, message, onConfirm, onCancel, confirmText = 'تأكيد', cancelText = 'إلغاء', type = 'info' }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div style={{
                    borderBottom: '2px solid var(--primary-color)',
                    paddingBottom: '15px',
                    marginBottom: '15px',
                    fontWeight: 'bold',
                    fontSize: '1.2rem',
                    color: 'var(--secondary-color)'
                }}>
                    {title}
                </div>

                <div style={{ marginBottom: '25px', color: '#555' }}>
                    {message}
                </div>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                    {onCancel && (
                        <button onClick={onCancel} className="btn-secondary" style={{ width: 'auto', borderRadius: '20px' }}>
                            {cancelText}
                        </button>
                    )}
                    <button onClick={onConfirm} className="btn" style={{ width: 'auto', borderRadius: '20px' }}>
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Modal;

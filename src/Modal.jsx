// Modal.jsx (El componente visual)
import React from 'react';

export function Modal({ isOpen, onClose, children }) {
    if (!isOpen) return null;

    return (
        <div
            onClick={onClose}
            style={{
                position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
                backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex',
                justifyContent: 'center', alignItems: 'center', zIndex: 1000
            }}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '8px' }}
            >
                {children}
                <button onClick={onClose} style={{ marginTop: '16px' }}>Cancelar</button>
            </div>
        </div>
    );
}
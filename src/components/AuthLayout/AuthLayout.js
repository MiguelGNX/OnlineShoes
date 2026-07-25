import React from 'react';

const layoutStyle = {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f7fafc', // Fondo neutro de pantalla completa
    padding: '20px'
};

const cardContainerStyle = {
    backgroundColor: '#ffffff',
    border: '2px solid #e2e8f0', // Borde definido
    borderRadius: '16px',
    padding: '32px 24px',
    maxWidth: '400px',
    width: '100%',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center'
};

const AuthLayout = ({ children }) => {
    return (
        <div style={layoutStyle}>
            <div style={cardContainerStyle}>
                {children}
            </div>
        </div>
    );
};

export default AuthLayout;
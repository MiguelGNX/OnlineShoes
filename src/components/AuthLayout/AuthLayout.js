import React from 'react';

const AuthLayout = ({ children }) => {
    const containerStyle = {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '10px',
        marginTop: '20px',
        color: '#fa0000',
    };

    //Estilo para los inputs
    const inputStyle ={
        border: '3px solid #4CAF50',
        borderRadius: '5px',
        padding: '10px',
        outline: 'none',
    }

    return (
        <div style={containerStyle}>
            {children}
        </div>
    );
};

export default AuthLayout;
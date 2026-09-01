import React from 'react';

// Exportamos la constante para mantener la reutilización de estilos
export const inputStyle = {
    border: '2px solid #3b82f6', // Tamaño y color de borde
    borderRadius: '6px',
    padding: '10px 14px',
    outline: 'none',
    width: '100%',
    maxWidth: '250px',
    marginBottom: '12px', // Espaciado inferior entre inputs
};

// Este componente acepta todas las propiedades de un input normal (...props)
const Input = (props) => {
    return <input style={inputStyle} {...props} />;
};

export default Input;
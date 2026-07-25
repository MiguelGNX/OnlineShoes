import React from 'react';
import Button from '@mui/material/Button';

// Estilos visuales estándar compartidos por todos los botones
const buttonStyle = {
    marginTop: '20px',
    borderRadius: '8px',
    padding: '8px 20px',
    textTransform: 'none',
    fontWeight: 'bold',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
};

const ButtonA = ({ children, onClick, style = {} }) => {
    return (
        <Button
            variant="contained"
            color="primary"
            onClick={onClick} // Recibe y ejecuta cualquier acción que le envíen
            style={{ ...buttonStyle, ...style }} // Permite pequeños ajustes de margen si se requiere
        >
            {children}
        </Button>
    );
};

export default ButtonA;
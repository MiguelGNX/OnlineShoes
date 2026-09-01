import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/AuthLayout/AuthLayout';
import Input from '../../components/InputStyle/Input';
import ButtonA from '../../components/ButtonA/ButtonA';
import ResponsiveDatePickers from '../../components/ResponsiveDatePick/ResponsiveDatePickers';

const RegisterUser = () => {
    const navigate = useNavigate();
    // Estado para capturar la fecha seleccionada
    const [fechaNacimiento, setFechaNacimiento] = useState(null);

    return (
        <AuthLayout>
            <h1>Ingresa los datos para crear tu cuenta</h1>

            <Input type="text" placeholder="Nombres" />
            <Input type="text" placeholder="Apellidos" />
            
            {/* Componente de Fecha con su estado vinculado */}
            <ResponsiveDatePickers 
                value={fechaNacimiento} 
                onChange={(nuevaFecha) => setFechaNacimiento(nuevaFecha)} 
            />

            <Input type="email" placeholder="Correo electrónico" />
            <Input type="password" placeholder="Contraseña" />
            <Input type="password" placeholder="Confirmar Contraseña" />

            <ButtonA onClick={() => navigate('/')}>
                Registrarse
            </ButtonA>
        </AuthLayout>
    );
};

export default RegisterUser;
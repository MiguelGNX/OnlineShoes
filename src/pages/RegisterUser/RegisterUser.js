import React from 'react'
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/AuthLayout/AuthLayout';
import Input from '../../components/InputStyle/Input';
import ButtonA from '../../components/ButtonA/ButtonA';
const RegisterUser = () => {
    const navigate = useNavigate();

    
    return (
        <AuthLayout>

            <h1>Ingresa los datos para crear tu cuenta</h1>
            
            <Input type="text" placeholder="Nombres" />
            <Input type="text" placeholder="Apellidos" />
            <Input type="email" placeholder="Correo electrónico" />
            <Input type="password" placeholder="Contraseña" />
            <Input type="password" placeholder="Confirmar Contraseña" />
            
            <ButtonA onClick={() => navigate('/')}>
                Registrarse
            </ButtonA>
            {/* <button type="submit" onClick={() => navigate('/')}>Registrarse</button> */}

        </AuthLayout>
    )
}

export default RegisterUser
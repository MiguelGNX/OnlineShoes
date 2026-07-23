import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/AuthLayout/AuthLayout';
import Input from '../../components/InputStyle/Input';
const Login = () => {
    const navigate = useNavigate();

    

    return (
        <AuthLayout>
            <h1>Bienvenido a mi aplicación</h1>
            <p>INICIA SESION.</p>
            
            <Input type="text" placeholder="Usuario" />
            
            <Input type="password" placeholder="Contraseña" />
            
            <button type="submit" onClick={()=> navigate('/home')}>Iniciar Sesión</button>
            
            {/* Al hacer clic, navega hacia la ruta configurada en Rutas.jsx */}
            <button type="button" onClick={() => navigate('/registro')}>
                Registrarse
            </button>
        </AuthLayout>
    );
};

export default Login;
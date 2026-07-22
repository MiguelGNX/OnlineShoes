import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from '../../pages/Login/Login';
import HomePage from '../../pages/HomePage/HomePage';
import RegisterUser from '../../pages/RegisterUser/RegisterUser';

const Rutas = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* Ruta raíz: Carga el Login */}
                <Route path="/" element={<Login />} />
                
                {/* Ruta de inicio o dashboard */}
                <Route path="/home" element={<HomePage />} />
                
                {/* Si creas la pantalla de registro, la agregas aquí: */}
                {/* <Route path="/registro" element={<Registro />} />  */}
                <Route path="/registro" element={<RegisterUser />} />
            </Routes>
        </BrowserRouter>
    );
};

export default Rutas;
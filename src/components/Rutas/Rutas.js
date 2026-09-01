import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from '../../pages/Login/Login';
import HomePage from '../../pages/HomePage/HomePage';
import RegisterUser from '../../pages/RegisterUser/RegisterUser';
import ShoppingCart from '../../pages/ShoppingCart/ShoppingCart';
import PayPage from '../../pages/PayPage/PayPage';

const Rutas = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* Ruta raíz: Carga el Login */}
                <Route path="/" element={<Login />} />
                
                {/* Ruta de inicio o dashboard */}
                <Route path="/home" element={<HomePage />} />

                {/* Ruta de registro de usuario */}
                <Route path="/registro" element={<RegisterUser />} />

                {/* Ruta de carrito de compras */}
                <Route path="/carrito" element={<ShoppingCart />} />

                {/*Ruta de pago*/}
                <Route path="/pago" element={<PayPage />} />

            </Routes>
        </BrowserRouter>
    );
};

export default Rutas;
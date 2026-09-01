import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { AiOutlineMenu } from 'react-icons/ai';
import TemporaryDrawer from '../customDrawer/TemporaryDrawer';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useNavigate } from 'react-router-dom';
import logoImg from '../../img/Code_Generated_Image.png';

// Estilo Flexbox para distribuir los 3 bloques de forma simétrica
const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '10px 20px',
  width: '100%',
  boxSizing: 'border-box'
};

const Navbar = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen) => {
    setOpen(newOpen);
  };

  return (
    <>
      <header className='fondoHeader' style={headerStyle}>
        
        {/* 1. SECCIÓN IZQUIERDA: Botón del menú hamburguesa */}
        <div style={{ display: 'flex', alignItems: 'center', minWidth: '40px' }}>
          <Button onClick={() => toggleDrawer(true)}>
            <AiOutlineMenu className='shared-styles' />
          </Button>
        </div>

        {/* 2. SECCIÓN CENTRO: Logo alineado al centro exacto */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Link to='/' style={{ display: 'flex', alignItems: 'center' }}>
            <img 
              src={logoImg} 
              alt="Logo Tienda" 
              className='logo shared-styles' 
              style={{ maxHeight: '40px', objectFit: 'contain' }} 
            />
          </Link>
        </div>

        {/* 3. SECCIÓN DERECHA: Icono del Carrito empujado a la derecha */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', minWidth: '40px' }}>
          <IconButton onClick={() => navigate('/carrito')} color="inherit" aria-label="cart">
            <ShoppingCartIcon />
          </IconButton>
        </div>

      </header>

      <TemporaryDrawer open={open} toggleDrawer={toggleDrawer} />
    </>
  );
};

export default Navbar;
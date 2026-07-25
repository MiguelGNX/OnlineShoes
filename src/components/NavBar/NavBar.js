import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import { AiOutlineMenu } from 'react-icons/ai';
import { GiConsoleController } from "react-icons/gi";
import TemporaryDrawer from '../customDrawer/TemporaryDrawer';

const Navbar = () => {
  // Estado para controlar la visibilidad del Drawer
  const [open, setOpen] = useState(false);

  // Función estándar para actualizar el estado
  const toggleDrawer = (newOpen) => {
    setOpen(newOpen);
  };

  return (
    <>
      <header className='fondoHeader'>
        {/* Al hacer clic enviamos directamente el valor true */}
        <Button onClick={() => toggleDrawer(true)}>
          <AiOutlineMenu className='shared-styles' />
        </Button>
        <div className='first-container'>
          <Link to='/'>
            <GiConsoleController className='logo shared-styles' />
          </Link>
        </div>
      </header>

      {/* Pasamos 'open' y la función 'toggleDrawer' como props */}
      <TemporaryDrawer open={open} toggleDrawer={toggleDrawer} />
    </>
  );
};

export default Navbar;
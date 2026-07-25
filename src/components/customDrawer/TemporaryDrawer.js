import React from 'react';
import { Drawer, Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider } from '@mui/material';
import { Link } from 'react-router-dom';
import { AiOutlineHome, AiOutlineShopping, AiOutlineUser } from 'react-icons/ai';

// Recibimos 'open' y 'toggleDrawer' mediante desestructuración de props ({ open, toggleDrawer })
const TemporaryDrawer = ({ open, toggleDrawer }) => {

  const menuItems = [
    { text: 'Inicio', path: '/home', icon: <AiOutlineHome size={22} /> },
    { text: 'Catálogo / Tenis', path: '/home', icon: <AiOutlineShopping size={22} /> },
    { text: 'Mi Cuenta', path: '/login', icon: <AiOutlineUser size={22} /> },
  ];

  return (
    <Drawer 
      anchor="left" 
      open={open} 
      onClose={() => toggleDrawer(false)} // Cierra al hacer clic fuera o presionar ESC
    >
      <Box 
        sx={{ width: 250 }} 
        role="presentation" 
        onClick={() => toggleDrawer(false)} // Cierra al seleccionar una opción
      >
        <Box sx={{ padding: '16px', textAlign: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>
          Tienda Tenis
        </Box>
        <Divider />
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton component={Link} to={item.path}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default TemporaryDrawer;
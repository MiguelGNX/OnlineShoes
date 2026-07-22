import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
//import {Link } from 'react-router-dom';
import { Button } from '@mui/material';


const TemporaryDrawer = ({ open, toggleDrawer }) => {
  const DrawerList = (


    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <Button>Mas Contenido</Button>
      <div>
        <button>Inicio</button>
      </div>
      <div>
        <button >Mas Contenido</button>
      </div>
      <button> Quien Soy</button>
    </Box>
  );

  return (
    <Drawer open={open} onClose={toggleDrawer(false)}>
      {DrawerList}
    </Drawer>
  );
};

export default TemporaryDrawer;

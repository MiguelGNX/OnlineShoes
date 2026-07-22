import * as React from 'react';
import { BrowserRouter as Router, Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import TemporaryDrawer from '../../components/customDrawer/index';
import { AiOutlineMenu } from 'react-icons/ai';
import { GiConsoleController } from "react-icons/gi";
//import Rutas from '../../components/Rutas/Rutas';
import Card from '../../components/Cards/Card';


const HomePage = () => {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  return (
    <>

     
        <div>
          <header className='fondoHeader'>
            <Button onClick={toggleDrawer(true)}> <AiOutlineMenu className='shared-styles' /> </Button>
            <div className='first-container'>
              <Link to='/'>
                <GiConsoleController className='logo shared-styles' />
              </Link>
            </div>
          </header>
          <body>
            <h1>Bienvenido a mi aplicación home page</h1>
          </body>
        </div>
        <TemporaryDrawer open={open} toggleDrawer={toggleDrawer} />
        {/* <Rutas /> */}
     
      <Card />
    </>
  );
};

export default HomePage;
 

import React from 'react';
import Navbar from '../../components/NavBar/NavBar';
import Card from '../../components/Cards/Card';
import { CARD_INFO } from '../../data/TenisData';

const HomePage = () => {
  return (
    <>
      <Navbar />
      <main>
        <h1>Bienvenido a mi aplicación home page</h1>
        <Card items={CARD_INFO} />
      </main>
    </>
  );
};

export default HomePage;
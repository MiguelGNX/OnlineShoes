import React from 'react';
import { Card, CardTitle } from 'react-bootstrap-card';
import { Divider } from '@mui/material';

// Estilos encapsulados para la tarjeta individual
const cardStyle = {
    backgroundColor: '#ffffff',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    padding: '16px',
    width: '260px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    cursor: 'pointer'
};

const imgContainerStyle = {
    width: '100%',
    height: '180px',
    marginBottom: '12px',
    borderRadius: '8px',
    backgroundColor: '#ffffff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
};

const CardItem = ({ teni, onClick }) => {
    return (
        <Card style={cardStyle} onClick={onClick}>
            <div style={imgContainerStyle}>
                <img 
                    src={teni.imgTeni} 
                    alt={teni.nomTeni} 
                    style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '5px' }} 
                />
            </div>
            
            <CardTitle style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '6px' }}>
                {teni.nomTeni}
            </CardTitle>
            
            <Divider style={{ width: '100%', margin: '4px 0' }} />
            
            <div style={{ color: '#4a5568', fontSize: '0.9rem', margin: '10px 0' }}>
                {teni.infoTeni}
            </div>
            
            <div style={{ color: '#e53e3e', fontSize: '1.2rem', marginTop: 'auto' }}>
                {teni.emoticon}
            </div>
        </Card>
    );
};

export default CardItem;
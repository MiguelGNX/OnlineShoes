import React, { useState } from 'react';
import CardItem from '../../components/CardItem/CardItem';
import TeniModal from '../../components/TeniModal/TeniModal';

const containerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px',
    padding: '20px'
};

const Card = ({ items = [], children }) => {
    const [selectedTeni, setSelectedTeni] = useState(null);

    return (
        <div style={containerStyle}>
            {children}
            
            {/* Renderiza únicamente los items utilizando CardItem */}
            {items.map((teni) => (
                <CardItem 
                    key={teni.id || teni.nomTeni} 
                    teni={teni} 
                    onClick={() => setSelectedTeni(teni)} 
                />
            ))}

            {/* Modal de detalle */}
            <TeniModal 
                teni={selectedTeni} 
                onClose={() => setSelectedTeni(null)} 
            />
        </div>
    );
};

export default Card;
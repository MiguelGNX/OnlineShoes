import React, { useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal, Box, Typography, IconButton, Button, Chip } from '@mui/material';
import { AiOutlineClose, AiOutlineShoppingCart } from 'react-icons/ai';
import CustomButton from '../customDrawer/TemporaryDrawer';
import ButtonA from '../ButtonA/ButtonA';

// Estilo para un modal más amplio (dos columnas)
const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90%',
    maxWidth: '700px',
    bgcolor: 'background.paper',
    borderRadius: '16px',
    boxShadow: 24,
    p: 4,
    outline: 'none',
    position: 'relative'
};

const TeniModal = ({ teni, onClose }) => {
    const navigate = useNavigate();
    const [activeImg, setActiveImg] = useState(0);
    const [selectedSize, setSelectedSize] = useState(null);
    

    if (!teni) return null;

    // Tallas de ejemplo para la tienda
    const tallasDisponibles = [25, 26, 26.5, 27, 27.5, 28];

    return (
        <Modal open={Boolean(teni)} onClose={onClose}>
            <Box sx={modalStyle}>
                
                {/* 1. Botón "X" de cierre en la esquina */}
                <IconButton 
                    onClick={onClose} 
                    sx={{ position: 'absolute', top: 12, right: 12 }}
                >
                    <AiOutlineClose />
                </IconButton>

                {/* Contenedor Grid / Flexbox de 2 Columnas */}
                <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginTop: '10px' }}>
                    
                    {/* COLUMNA IZQUIERDA: CARRUSEL / IMÁGENES */}
                    <div style={{ flex: '1 1 280px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ width: '100%', height: '220px', display: 'flex', justifyContent: 'center' }}>
                            <img 
                                src={teni.galeria ? teni.galeria[activeImg] : teni.imgTeni} 
                                alt={teni.nomTeni} 
                                style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} 
                            />
                        </div>
                        
                        {/* Miniaturas de fotos */}
                        {teni.galeria && teni.galeria.length > 1 && (
                            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                                {teni.galeria.map((img, index) => (
                                    <img 
                                        key={index}
                                        src={img}
                                        alt="thumb"
                                        onClick={() => setActiveImg(index)}
                                        style={{ 
                                            width: '50px', 
                                            height: '50px', 
                                            borderRadius: '6px', 
                                            cursor: 'pointer',
                                            border: activeImg === index ? '2px solid #1976d2' : '1px solid #ccc'
                                        }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* COLUMNA DERECHA: DETALLES Y ACCIONES */}
                    <div style={{ flex: '1 1 280px', display: 'flex', flexDirection: 'column' }}>
                        <Typography variant="h5" component="h2" style={{ fontWeight: 'bold' }}>
                            {teni.nomTeni}
                        </Typography>
                        
                        <Typography variant="h6" color="primary" style={{ fontWeight: 'bold', margin: '8px 0' }}>
                            $2,199.00 MXN
                        </Typography>

                        <Typography variant="body2" color="text.secondary" style={{ marginBottom: '16px' }}>
                            {teni.infoTeni}
                        </Typography>

                        {/* SELECTOR DE TALLAS */}
                        <Typography variant="subtitle2" style={{ fontWeight: 'bold', marginBottom: '8px' }}>
                            Selecciona tu talla (MX):
                        </Typography>
                        
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                            {tallasDisponibles.map((talla) => (
                                <Chip 
                                    key={talla} 
                                    label={talla} 
                                    clickable 
                                    color={selectedSize === talla ? "primary" : "default"}
                                    onClick={() => setSelectedSize(talla)}
                                    variant={selectedSize === talla ? "filled" : "outlined"}
                                />
                            ))}
                        </div>

                        {/* BOTÓN DE ACCIÓN PRINCIPAL */}
                        <ButtonA 
                            onClick={() => {
                                if(!selectedSize) return alert('Por favor selecciona una talla');
                                alert(`Agregado ${teni.nomTeni} Talla ${selectedSize} al carrito`);
                                onClose();
                            }}
                            style={{ marginTop: 'auto', width: '100%' }}
                        >
                            <AiOutlineShoppingCart style={{ marginRight: '8px', fontSize: '1.2rem' }} />
                            Agregar al Carritoooooo
                        </ButtonA>

                        <ButtonA 
                            onClick={() => navigate('/pago')}
                        >
                            <AiOutlineShoppingCart style={{ marginRight: '8px', fontSize: '1.2rem' }} />
                            Comprar Ahora
                        </ButtonA>
                    </div>
                    

                </div>
            </Box>
        </Modal>
    );
};

export default TeniModal;
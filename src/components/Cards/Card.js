import { Divider } from '@mui/material';
import React from 'react';
import { Card, CardTitle } from 'react-bootstrap-card'; // Asegúrate de que estos imports son correctos
import Teni1 from '../../assets/img/AF1.png';
import Teni2 from '../../assets/img/Blazer-Mid.png';
import Teni3 from '../../assets/img/Jordan-Low.png';
import Teni4 from '../../assets/img/Campus-Add.jpg';
import Teni5 from '../../assets/img/Tenis-Futbol.jpg'
const Cards = ({ children }) => {
    let Card_Info = [
        {
            imgTeni: Teni1,
            nomTeni: "Nike AF1",
            infoTeni: "Teni Air Force 1 diversos Colores",
            emoticon: "♥"
        },

        {
            imgTeni: Teni2,
            nomTeni: "Nike Blazer Mid",
            infoTeni: "Teni clasico Nike Bota Media",
            emoticon: "♥"
        },

        {
            imgTeni: Teni3,
            nomTeni: "Air Jordan 1 low",
            infoTeni: "Diseño clasico teni corto",
            emoticon: "♥"
        },

        {
            imgTeni: Teni4,
            nomTeni: "Addidas",
            infoTeni: "Teni para correr etc..z",
            emoticon: "♥"
        },

        {
            imgTeni: Teni5,
            nomTeni: "Addidas",
            infoTeni: "Teni para correr etc..z",
            emoticon: "♥"
        }
    ];

    return (
        <>
            <div>
                {children}
                <div className='card-container'>
                    {Card_Info.map((teni, index) => (
                        <Card key={index} className='custom-card'>

                            <div className='teni'>
                                <img className= 'teniImg' src={teni.imgTeni}/>
                            </div>
                            <CardTitle> {teni.nomTeni} </CardTitle>
                            <Divider />
                            <div className='juego'> {teni.infoTeni} </div>
                            <div className='juego'> {teni.emoticon} </div>

                        </Card>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Cards;
